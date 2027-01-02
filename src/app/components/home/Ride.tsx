"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ride as copy } from "@/content/home";
import type { LayoutName } from "./ride-engine";
import type { Ride as RideState, View } from "./ride-view";
import Scene from "./Scene";
import home from "./home.module.css";
import styles from "./ride.module.css";

type Game = typeof import("./ride-view");
type Phase = "rest" | "riding" | "done";

const BEST_KEY = "ride-best";
const ROLL_IN = 3.4; // seconds
const FADE = 0.35;
const REST = 1000; // ms

// Storage can be blocked, and a game should not break over a high score.
function readBest() {
  try {
    return Number(window.localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(blocks: number) {
  try {
    window.localStorage.setItem(BEST_KEY, String(blocks));
  } catch {}
}

const wide = () => window.matchMedia("(min-width: 64em)");

export default function Ride() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const again = useRef<HTMLButtonElement>(null);
  const blocksOut = useRef<HTMLElement>(null);
  const timeOut = useRef<HTMLElement>(null);

  const game = useRef<Game>();
  const view = useRef<View>();
  const state = useRef<RideState>();
  const frame = useRef(0);
  const leaving = useRef<Animation>();
  const arrival = useRef<IntersectionObserver>();
  const finishedAt = useRef(-REST);

  // Loading, ready to go, or not coming.
  const [ready, setReady] = useState<boolean>();
  const [phase, setPhase] = useState<Phase>("rest");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [isRecord, setIsRecord] = useState(false);

  const layout = (): LayoutName => (wide().matches ? "wide" : "compact");

  // Draws the coin waiting at the top, with its chain behind it.
  const park = useCallback((blocks?: number) => {
    if (!game.current || !view.current) return;
    cancelAnimationFrame(frame.current);
    const name = layout();
    state.current = new game.current.Ride(game.current.layouts[name], blocks);
    view.current.resize(name);
    view.current.resetCamera();
    view.current.draw(state.current, { world: 0 });
  }, []);

  // Downloaded shortly before the section scrolls into view.
  useEffect(() => {
    const section = canvas.current!.closest("section")!;
    const art = section.querySelector<HTMLElement>(`.${home.art}`)!;
    let gone = false;

    setBest(readBest());

    const rollIn = () => {
      const started = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - started) / 1000 / ROLL_IN);
        view.current!.draw(state.current!, { world: 0, back: 1500 * (1 - t) ** 2.2 });
        if (t < 1) frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    };

    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        try {
          const loaded = await import("./ride-view");
          const created = await loaded.createView(canvas.current!, art);
          if (gone) return;
          game.current = loaded;
          view.current = created;
        } catch {
          // No game then, but the artwork is still there.
          setReady(false);
          return;
        }
        setReady(true);
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (still) {
          park();
          return;
        }
        arrive.observe(art);
        arrival.current = arrive;
      },
      { rootMargin: "100% 0px" },
    );
    // The train rolls in once, the first time the line is on screen.
    const arrive = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.3) return;
        arrive.disconnect();
        park();
        rollIn();
      },
      { threshold: [0.31, 0.5] },
    );
    near.observe(section);

    return () => {
      gone = true;
      near.disconnect();
      arrive.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [park]);

  // Keep the parked train on the line when the window changes size.
  useEffect(() => {
    if (!ready || phase === "riding") return;
    const el = canvas.current!;
    let size = `${el.clientWidth} ${el.clientHeight}`;
    const observer = new ResizeObserver(() => {
      const now = `${el.clientWidth} ${el.clientHeight}`;
      if (now !== size && state.current) park(state.current.blocks);
      size = now;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ready, phase, park]);

  const start = () => {
    if (!game.current) return;
    // The last press of a ride can land just after it ends, on this button.
    if (performance.now() - finishedAt.current < REST) return;
    // Pressed before the train rolled in.
    arrival.current?.disconnect();
    leaving.current?.cancel();
    park();
    setPhase("riding");
  };

  useEffect(() => {
    if (phase !== "riding") return;
    const { SECONDS } = game.current!;
    const canvasEl = canvas.current!;
    const section = canvasEl.closest("section")!;
    const ride = state.current!;
    const drawing = view.current!;
    const button = again.current;
    const name = layout();
    const box = section.getBoundingClientRect();
    section.scrollIntoView({ block: box.height > window.innerHeight ? "end" : "start" });
    stage.current!.focus({ preventScroll: true });
    drawing.resize(name, true);

    let last = performance.now();
    let shown = { blocks: -1, left: -1 };

    const end = (finished: boolean) => {
      cancelAnimationFrame(frame.current);
      const { blocks } = ride;
      if (finished) {
        finishedAt.current = performance.now();
        const previous = readBest();
        const record = blocks > previous;
        if (record) saveBest(blocks);
        setBest(Math.max(previous, blocks));
        setIsRecord(record && previous > 0);
        setScore(blocks);
      }
      setPhase(finished ? "done" : "rest");
    };

    const tick = (now: number) => {
      // A slow frame, or a tab left in the background, doesn't cost any time.
      const dt = Math.min(0.04, Math.max(0, (now - last) / 1000));
      last = now;
      ride.update(dt);
      drawing.draw(ride, { world: Math.min(1, ride.time / FADE), since: ride.time }, dt);

      const left = Math.max(0, Math.ceil(SECONDS - ride.time));
      if (ride.blocks !== shown.blocks) blocksOut.current!.textContent = String(ride.blocks);
      if (left !== shown.left) timeOut.current!.textContent = String(left);
      shown = { blocks: ride.blocks, left };

      if (ride.time >= SECONDS) end(true);
      else frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);

    // Everything pressed right now: fingers, the mouse, keys.
    const pressed = new Set<number | string>();
    const hold = (what: number | string) => {
      pressed.add(what);
      ride.held = true;
    };
    const letGo = (what: number | string) => {
      pressed.delete(what);
      ride.held = pressed.size > 0;
    };
    const onControl = (event: Event) =>
      event.target instanceof Element && event.target.closest("a, button, input, textarea");
    const key = (event: KeyboardEvent) => {
      if (event.type === "keyup") {
        letGo(event.key);
        return;
      }
      if (event.key === "Escape") end(false);
      if (event.key !== " " && event.key !== "ArrowDown") return;
      if (onControl(event)) return;
      event.preventDefault();
      hold(event.key);
    };
    const press = (event: PointerEvent) => {
      if (event.button === 0 && !onControl(event)) hold(event.pointerId);
    };
    const release = (event: PointerEvent) => letGo(event.pointerId);
    const blur = () => {
      pressed.clear();
      ride.held = false;
    };
    const resize = () => {
      if (layout() !== name) end(false);
      else drawing.resize(name, true);
    };
    // Scrolling away ends it.
    const away = new IntersectionObserver(
      ([entry]) => entry.intersectionRatio < 0.2 && end(false),
      { threshold: 0.2 },
    );
    const seen = window.setTimeout(() => away.observe(section), 1500);
    const el = stage.current!;
    el.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("blur", blur);
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", key);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(seen);
      away.disconnect();
      el.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", blur);
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", key);
      window.removeEventListener("resize", resize);

      // Back to the artwork, with the chain as long as it got.
      const fade = canvasEl.animate({ opacity: 0 }, { duration: 300, fill: "forwards" });
      leaving.current = fade;
      fade.onfinish = () => {
        park(ride.blocks);
        fade.cancel();
        canvasEl.animate({ opacity: [0, 1] }, 400);
      };
      if (document.activeElement === document.body) button?.focus({ preventScroll: true });
    };
  }, [phase, park]);

  const riding = phase === "riding";
  const result = `${score} blocks in the chain.`;

  return (
    <Scene
      id="ride"
      art="ride"
      className={`${home.black} ${home.cordRight} ${home.outRight} ${styles.ride}`}
      layer={
        <>
          <canvas ref={canvas} className={styles.canvas} aria-hidden />
          <p className="sr-only" aria-live="polite">
            {phase === "done" && result}
          </p>
          {riding && (
            <div
              ref={stage}
              className={styles.stage}
              role="group"
              aria-label="The ride. Hold the space bar on the way down and let go on the way up. Escape stops it."
              tabIndex={-1}
              onContextMenu={(event) => event.preventDefault()}
            >
              <dl className={styles.score}>
                <div>
                  <dt>blocks</dt>
                  <dd ref={blocksOut} />
                </div>
                <div>
                  <dt>seconds left</dt>
                  <dd ref={timeOut} />
                </div>
              </dl>
              <button type="button" className={styles.stop} onClick={() => setPhase("rest")}>
                Stop
              </button>
            </div>
          )}
        </>
      }
    >
      <div className={styles.words} data-away={riding}>
        <p className={home.when}>{copy.when}</p>
        <h2>{phase === "done" ? result : copy.title}</h2>
      </div>
      <div className={`${home.aside} ${styles.words}`} data-away={riding}>
        <p className={`${home.body} ${phase === "done" ? styles.result : ""}`}>
          {phase !== "done"
            ? copy.body
            : isRecord
              ? "That’s your longest yet."
              : score === best
                ? "A good start. Hold on the way down to pick up speed."
                : `Your longest is ${best}. Hold on the way down to pick up speed.`}
        </p>
        <div className={styles.go}>
          {ready !== false && (
            <button
              ref={again}
              type="button"
              className="btn"
              onClick={start}
              // Still holding a key when the ride ends shouldn't start another, or scroll.
              onKeyDown={(event) => {
                if (event.repeat && event.key !== "Tab") event.preventDefault();
              }}
              disabled={!ready}
            >
              {phase === "done" ? "Ride again" : "Ride"}
            </button>
          )}
          {phase === "rest" && best > 0 && <span>Your longest chain: {best}</span>}
        </div>
      </div>
    </Scene>
  );
}
