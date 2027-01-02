// Draws the ride on a canvas laid over the whole section. Until it starts, only
// the coin and its chain are drawn and the artwork shows through underneath.
import { CAR, GAP, Ride, SECONDS, layouts, type LayoutName } from "./ride-engine";

const SPRITES = ["coin", "block", "bit", "candle-red", "candle-glass", "glow"] as const;
type SpriteName = (typeof SPRITES)[number];

const INK = "#f5f3fa";
const WALL = "#020003";

// Blender's lacquered cord, from the outside in: width and colour.
const CORD: [width: number, colour: string][] = [
  [24, "#a31402"],
  [21.5, "#d72a0c"],
  [17, "#ef3a19"],
  [9, "#fb4c2a"],
];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const ease = (t: number) => t * t * (3 - 2 * t);

// The same made-up candle sizes as in the artwork.
const hash = (n: number) => {
  const v = Math.sin(n * 12.9898) * 43758.5453;
  return v - Math.floor(v);
};

export interface Frame {
  // 0 shows the artwork underneath, 1 is the game's own world.
  world: number;
  // How far back along the line the train still is when it rolls in.
  back?: number;
  // Seconds since the ride began, for the camera and the hints.
  since?: number;
}

let loading: Promise<Record<SpriteName, HTMLImageElement>> | undefined;

function loadSprites() {
  loading ??= Promise.all(
    SPRITES.map(async (name) => {
      const image = new Image();
      image.src = `/images/ride/${name}.webp`;
      await image.decode();
      return [name, image] as const;
    }),
  )
    .then((entries) => Object.fromEntries(entries) as Record<SpriteName, HTMLImageElement>)
    .catch((error) => {
      // Try again next time instead of remembering the failure.
      loading = undefined;
      throw error;
    });
  return loading;
}

export async function createView(canvas: HTMLCanvasElement, art: HTMLElement) {
  return new View(canvas, art, await loadSprites());
}

export class View {
  private ctx: CanvasRenderingContext2D;
  private font = "sans-serif";
  private width = 0;
  private height = 0;
  private dpr = 1;
  // Size of one world unit, and where the artwork starts, in CSS pixels.
  private scale = 1;
  private top = 0;
  private fitted = false;
  private camX = 0;
  private camY = 0;
  private candles = new Map<number, { top: number; bottom: number; up: boolean } | null>();
  private candlesFor?: Ride;

  constructor(
    private canvas: HTMLCanvasElement,
    private art: HTMLElement,
    private sprites: Record<SpriteName, HTMLImageElement>,
  ) {
    this.ctx = canvas.getContext("2d")!;
    this.font = getComputedStyle(canvas).fontFamily;
  }

  // At rest the world lines up with the artwork. On a phone held sideways the
  // artwork is taller than the screen, so the ride is scaled to fit instead.
  resize(layout: LayoutName, riding = false) {
    const box = this.canvas.getBoundingClientRect();
    const art = this.art.getBoundingClientRect();
    this.width = box.width;
    this.height = box.height;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(box.width * this.dpr);
    this.canvas.height = Math.round(box.height * this.dpr);
    this.scale = art.width / layouts[layout].width;
    this.fitted = riding && art.height > window.innerHeight;
    this.top = art.top - box.top;
    if (this.fitted) {
      const fits = (window.innerHeight * 0.94) / art.height;
      this.scale *= fits;
      this.top = box.height - art.height * fits;
    }
  }

  resetCamera() {
    this.camX = 0;
    this.camY = 0;
  }

  draw(ride: Ride, { world, back = 0, since = 0 }: Frame, dt = 0) {
    const { ctx, dpr, scale, width, height } = this;

    // The coin starts where the artwork has it, then moves left so there is more
    // of the line ahead to read.
    const settled = (0.38 * width) / scale;
    const parked = this.fitted ? settled : ride.layout.parkedAt;
    this.camX = ride.x - parked - (settled - parked) * ease(clamp(since / 3, 0, 1));
    // Follow it up when it flies out of the top.
    const ceiling = ride.y - 140 + this.top / scale;
    const wanted = world > 0 ? Math.min(0, ceiling) : 0;
    this.camY += (wanted - this.camY) * (1 - Math.exp(-dt * 7));

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (world > 0) {
      ctx.globalAlpha = world;
      this.drawWall();
      this.toWorld();
      this.drawCandles(ride);
      this.drawLine(ride);
      ctx.globalAlpha = 1;
    }
    this.toWorld();
    this.drawBits(ride, world);
    this.drawTrain(ride, back);
    if (world === 1) this.drawHint(ride, since);
  }

  private toWorld() {
    const k = this.scale * this.dpr;
    this.ctx.setTransform(k, 0, 0, k, -this.camX * k, this.top * this.dpr - this.camY * k);
  }

  private drawWall() {
    const { ctx, width, height } = this;
    ctx.fillStyle = WALL;
    ctx.fillRect(0, 0, width, height);
    const top = Math.max(0, height - width * 1.5);
    ctx.drawImage(this.sprites.glow, 0, top, width, height - top);
    // Fades into the walls above and below, like the artwork.
    const fade = ctx.createLinearGradient(0, top, 0, height);
    fade.addColorStop(0, WALL);
    fade.addColorStop(top > 0 ? 0.4 : 0.16, "rgb(2 0 3 / 0)");
    fade.addColorStop(0.86, "rgb(2 0 3 / 0)");
    fade.addColorStop(1, WALL);
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, width, height);
  }

  private drawLine(ride: Ride) {
    const { ctx } = this;
    const path = new Path2D();
    const end = this.camX + this.width / this.scale + 40;
    for (let x = this.camX - 40; x < end; x += 5) path.lineTo(x, ride.track.y(x));
    ctx.lineJoin = "round";
    for (const [width, colour] of CORD) {
      ctx.lineWidth = width;
      ctx.strokeStyle = colour;
      ctx.stroke(path);
    }
    // The light catches it from the top left.
    ctx.save();
    ctx.translate(-2.4, -3.6);
    ctx.lineWidth = 3.4;
    ctx.strokeStyle = "rgb(255 178 158 / 0.62)";
    ctx.stroke(path);
    ctx.restore();
  }

  private candle(ride: Ride, k: number) {
    if (this.candlesFor !== ride) {
      this.candles.clear();
      this.candlesFor = ride;
    }
    const known = this.candles.get(k);
    if (known !== undefined) return known;
    const x = 64 * k + 24;
    let top = 0;
    for (let q = x - 24; q <= x + 24; q += 4) top = Math.max(top, ride.track.y(q));
    top += 40;
    const bottom = Math.min(top + 70 + hash(k) * 120, ride.layout.floor);
    const candle =
      bottom - top < 44 ? null : { top, bottom, up: ride.track.y(x + 4) < ride.track.y(x - 4) };
    this.candles.set(k, candle);
    return candle;
  }

  private drawCandles(ride: Ride) {
    const first = Math.max(ride.layout.firstCandle, Math.floor((this.camX - 60) / 64));
    const last = Math.ceil((this.camX + this.width / this.scale + 20) / 64);
    for (let k = first; k <= last; k++) {
      const candle = this.candle(ride, k);
      if (!candle) continue;
      // The sprite is 80 by 260 units with the body from 30 to 230. Its ends are
      // kept as they are and the middle is stretched.
      const sprite = this.sprites[candle.up ? "candle-red" : "candle-glass"];
      const px = sprite.naturalWidth / 80;
      const left = 64 * k + 24 - 40;
      const end = Math.min(30, (candle.bottom - candle.top) / 2);
      const snap = (y: number) => Math.round(y * this.scale * this.dpr) / (this.scale * this.dpr);
      const y = [candle.top - 30, candle.top + end, candle.bottom - end, candle.bottom + 30].map(snap);
      const source = [0, 30 + end, 230 - end, 260];
      for (let i = 0; i < 3; i++) {
        if (y[i + 1] <= y[i]) continue;
        this.ctx.drawImage(
          sprite,
          0,
          source[i] * px,
          80 * px,
          (source[i + 1] - source[i]) * px,
          left,
          y[i],
          80,
          y[i + 1] - y[i],
        );
      }
    }
  }

  private drawBits(ride: Ride, world: number) {
    const { ctx } = this;
    // At rest, keep them clear of where the line joins the cord on the right.
    const end = world > 0 ? Infinity : ride.layout.width - 250;
    for (const bit of ride.bits) {
      if (bit.x > end) continue;
      const age = bit.takenAt < 0 ? 0 : ride.time - bit.takenAt;
      if (age > 0.3) continue;
      const size = 62 * (1 + age * 2.4);
      ctx.globalAlpha = 1 - age / 0.3;
      ctx.drawImage(this.sprites.bit, bit.x - size / 2, bit.y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
  }

  private sprite(name: "coin" | "block", size: number, lift: number, spot: ReturnType<Ride["behind"]>) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(spot.x, spot.y);
    ctx.rotate(spot.angle);
    ctx.drawImage(this.sprites[name], -size / 2, -lift - size / 2, size, size);
    ctx.restore();
  }

  private drawTrain(ride: Ride, back: number) {
    const start = this.camX - 120;
    for (let i = ride.blocks - 1; i >= 0; i--) {
      const spot = ride.behind(back + CAR + GAP * Math.max(0, i - (i > 0 ? ride.shift : 0)));
      if (spot.x < start) continue;
      const size = i === 0 ? 90 * (1 - 0.7 * Math.min(1, ride.shift)) : 90;
      this.sprite("block", size, 34, spot);
    }
    this.sprite("coin", 150, 57, ride.behind(back));
  }

  // For the first few hills, say what to do when it isn't being done.
  private drawHint(ride: Ride, since: number) {
    if (since > 9) return;
    const slope = ride.track.slope(ride.x);
    const text = !ride.held && slope > 0.15 ? "Hold" : ride.held && slope < -0.15 ? "Let go" : "";
    if (!text) return;
    const { ctx, dpr, scale } = this;
    const size = clamp(20 * scale, 16, 24);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `500 ${size}px ${this.font}`;
    const w = ctx.measureText(text).width + size * 1.6;
    const h = size * 2;
    const x = (ride.x - this.camX) * scale;
    const y = Math.max(h, this.top + (ride.y - this.camY - 190) * scale);
    ctx.beginPath();
    ctx.arc(x - (w - h) / 2, y, h / 2, Math.PI / 2, -Math.PI / 2);
    ctx.arc(x + (w - h) / 2, y, h / 2, -Math.PI / 2, Math.PI / 2);
    ctx.closePath();
    ctx.fillStyle = "rgb(60 48 110 / 0.78)";
    ctx.fill();
    ctx.strokeStyle = "rgb(255 255 255 / 0.32)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y + size * 0.05);
  }
}

export { Ride, SECONDS, layouts };
