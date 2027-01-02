// The ride: a coin in a small car on the red line, pulling a chain of glass blocks.
// Press and hold to get heavier, which is what you want on the way down.
//
// Distances are in world units. On desktop one unit is one pixel of the 1440px
// artwork, on phones it is half a pixel of the 390px one. y points down.

type Point = readonly [x: number, y: number];

interface Layout {
  // Turning points of the line. The artwork was drawn from the same numbers, so
  // the picture and the game line up when the ride starts.
  start: Point[];
  // Width of the artwork in world units.
  width: number;
  // Lowest a dip goes, and the lowest edge of a candle.
  low: number;
  floor: number;
  // Where the coin waits, and the first of the candles in the picture.
  parkedAt: number;
  firstCandle: number;
}

export const layouts = {
  wide: {
    start: [
      [-2400, 548], [250, 548], [330, 506], [410, 548], [520, 548], [560, 562], [690, 140],
      [824, 552], [972, 372], [1062, 432], [1196, 236], [1286, 300], [1450, 130],
    ],
    width: 1440,
    low: 552,
    floor: 606,
    parkedAt: 706,
    firstCandle: 13,
  },
  compact: {
    start: [
      [-2400, 598], [20, 598], [72, 566], [124, 598], [160, 610], [290, 150],
      [424, 604], [560, 404], [634, 464], [790, 250],
    ],
    width: 780,
    low: 606,
    floor: 684,
    parkedAt: 306,
    firstCandle: 7,
  },
} satisfies Record<string, Layout>;

export type LayoutName = keyof typeof layouts;

export const SECONDS = 45;
const STARTING_BLOCKS = 4;

const GRAVITY = 1000;
const HEAVY = 2.3;
const DRAG = 0.045;
const MIN_SPEED = 330;
const MAX_SPEED = 1120;
const STEP = 1 / 240;

export const CAR = 64; // coin to first block
export const GAP = 49; // block to block
const REACH = 74; // how close the coin has to get to a block to pick it up

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* --------------------------------------------------------------- the line */
export class Track {
  points: Point[];
  private last = 1;

  constructor(private layout: Layout, private random = Math.random) {
    this.points = [...layout.start];
  }

  // The stretch x is on. Lookups are nearly always next to the previous one.
  private stretch(x: number) {
    this.extend(x);
    let i = this.last;
    while (i > 1 && this.points[i - 1][0] > x) i--;
    while (i < this.points.length - 1 && this.points[i][0] < x) i++;
    this.last = i;
    return [this.points[i - 1], this.points[i]] as const;
  }

  y(x: number) {
    const [a, b] = this.stretch(x);
    const t = clamp((x - a[0]) / (b[0] - a[0]), 0, 1);
    return a[1] + ((b[1] - a[1]) * (1 - Math.cos(Math.PI * t))) / 2;
  }

  slope(x: number) {
    const [a, b] = this.stretch(x);
    const length = b[0] - a[0];
    const t = clamp((x - a[0]) / length, 0, 1);
    return (((b[1] - a[1]) * Math.PI) / (2 * length)) * Math.sin(Math.PI * t);
  }

  // Adds a dip, then a peak. The further the climb, the longer it takes.
  extend(x: number) {
    while (this.points[this.points.length - 1][0] < x + 200) {
      const { low } = this.layout;
      const [px, py] = this.points[this.points.length - 1];
      const r = this.random;
      const dip = clamp(py + 130 + r() * 290, py + 110, low);
      const dipX = px + Math.max(200, (dip - py) * (1.02 + r() * 0.3));
      const peak = clamp(dip - 120 - r() * 260, low - 400, low - 110);
      const peakX = dipX + Math.max(210, (dip - peak) * (1.1 + r() * 0.35));
      this.points.push([dipX, dip], [peakX, peak]);
    }
  }
}

/* --------------------------------------------------------------- the ride */
interface Bit {
  x: number;
  y: number;
  takenAt: number;
}

interface Spot {
  x: number;
  y: number;
  angle: number;
  // Distance travelled when the coin was here.
  d: number;
}

export class Ride {
  track: Track;
  x: number;
  y: number;
  vx = 0;
  vy = 0;
  angle = 0;
  airborne = false;
  held = false;
  time = 0;
  bits: Bit[] = [];
  trail: Spot[] = [];
  travelled = 0;
  // Eases the chain back by one place each time a block joins at the front.
  shift = 0;
  private plannedTo: number;

  constructor(
    readonly layout: Layout,
    public blocks = STARTING_BLOCKS,
    private random = Math.random,
  ) {
    this.track = new Track(layout, random);
    this.x = layout.parkedAt;
    this.y = this.track.y(this.x);
    this.angle = Math.atan(this.track.slope(this.x));
    this.plannedTo = layout.parkedAt + 40;
    this.layTrail();
    this.plan();
  }

  // The chain stands on the line behind the coin before the ride starts.
  private layTrail() {
    const length = CAR + GAP * (this.blocks + 2) + 1600;
    const spots: Spot[] = [{ x: this.x, y: this.y, angle: this.angle, d: 0 }];
    let d = 0;
    for (let x = this.x - 2; d > -length; x -= 2) {
      const prev = spots[spots.length - 1];
      const y = this.track.y(x);
      d -= Math.hypot(prev.x - x, prev.y - y);
      spots.push({ x, y, angle: Math.atan(this.track.slope(x)), d });
    }
    this.trail = spots.reverse();
    this.travelled = 0;
  }

  // Puts blocks where a good run would take you: some low in the dips, some in
  // the air where a fast coin comes off a peak.
  private plan() {
    while (this.plannedTo < this.x + 2600) {
      this.track.extend(this.plannedTo + 800);
      const i = this.track.points.findIndex(([x]) => x > this.plannedTo);
      const [x, y] = this.track.points[i];
      const isPeak = y < this.track.points[i - 1][1];
      if (isPeak) {
        const climb = x - this.track.points[i - 1][0];
        const from = x - climb * 0.34;
        const s = this.track.slope(from);
        const n = Math.hypot(1, s);
        const speed = 840;
        const y0 = this.track.y(from);
        for (const t of [0.32, 0.52, 0.72]) {
          const bx = from + (speed / n) * t;
          const by = y0 + ((speed * s) / n) * t + (GRAVITY * t * t) / 2 - 57;
          // Only where that flight is still clear of the line.
          if (by < this.track.y(bx) - 84) this.bits.push({ x: bx, y: by, takenAt: -1 });
        }
      } else if (this.random() < 0.4) {
        const bx = x + 20;
        this.bits.push({ x: bx, y: this.track.y(bx) - 66, takenAt: -1 });
      }
      this.plannedTo = x;
    }
  }

  update(dt: number) {
    for (let t = dt; t > 1e-6; t -= STEP) this.step(Math.min(STEP, t));
    this.time += dt;
    this.shift *= Math.exp(-dt * 9);
    this.plan();

    const behind = this.x - 1400;
    this.bits = this.bits.filter((bit) => bit.x > behind);
    const keep = this.travelled - 3200;
    if (this.trail[0].d < keep - 1600) this.trail = this.trail.filter((spot) => spot.d >= keep);
  }

  private step(dt: number) {
    const g = this.held ? GRAVITY * HEAVY : GRAVITY;
    this.vy += g * dt;
    const px = this.x;
    const py = this.y;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    const ground = this.track.y(this.x);
    if (this.y >= ground) {
      // On the line: keep the part of the speed that runs along it.
      const s = this.track.slope(this.x);
      const n = Math.hypot(1, s);
      const along = (this.vx + this.vy * s) / n;
      const speed = clamp(along * (1 - DRAG * dt), MIN_SPEED, MAX_SPEED);
      this.vx = speed / n;
      this.vy = (speed * s) / n;
      this.y = ground;
      this.airborne = false;
    } else {
      this.airborne = ground - this.y > 3;
    }

    const heading = this.airborne
      ? Math.atan2(this.vy, this.vx)
      : Math.atan(this.track.slope(this.x));
    this.angle += (heading - this.angle) * (1 - Math.exp(-dt * (this.airborne ? 9 : 26)));
    this.travelled += Math.hypot(this.x - px, this.y - py);
    const last = this.trail[this.trail.length - 1];
    if (this.travelled - last.d > 4) {
      this.trail.push({ x: this.x, y: this.y, angle: this.angle, d: this.travelled });
    }

    const cx = this.x + Math.sin(this.angle) * 57;
    const cy = this.y - Math.cos(this.angle) * 57;
    for (const bit of this.bits) {
      if (bit.takenAt < 0 && Math.hypot(bit.x - cx, bit.y - cy) < REACH) {
        bit.takenAt = this.time;
        this.blocks++;
        this.shift++;
      }
    }
  }

  // Where something is when it is d units behind the coin.
  behind(d: number): Spot {
    const at = this.travelled - d;
    let low = 0;
    let high = this.trail.length - 1;
    if (at >= this.trail[high].d) return { x: this.x, y: this.y, angle: this.angle, d: at };
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (this.trail[mid].d <= at) low = mid;
      else high = mid;
    }
    const a = this.trail[low];
    const b = this.trail[high];
    const t = clamp((at - a.d) / (b.d - a.d || 1), 0, 1);
    return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), angle: mix(a.angle, b.angle, t), d: at };
  }
}
