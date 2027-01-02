"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon, SystemIcon } from "./icons";
import type { ThemeMode } from "./theme-script";
import styles from "./site.module.css";

const modes: { mode: ThemeMode; label: string; Icon: () => JSX.Element }[] = [
  { mode: "system", label: "System theme", Icon: SystemIcon },
  { mode: "light", label: "Light theme", Icon: SunIcon },
  { mode: "dark", label: "Dark theme", Icon: MoonIcon },
];

function subscribe(onChange: () => void) {
  window.addEventListener("themechange", onChange);
  return () => window.removeEventListener("themechange", onChange);
}

const getMode = () => (document.documentElement.dataset.mode ?? "system") as ThemeMode;
const getServerMode = () => null;

// The highlight is drawn by CSS from html[data-mode], so it is right from the
// first paint; React only keeps aria-pressed in step.
export default function ThemeToggle() {
  const current = useSyncExternalStore<ThemeMode | null>(subscribe, getMode, getServerMode);

  return (
    <div className={styles.toggle} role="group" aria-label="Theme">
      {modes.map(({ mode, label, Icon }) => (
        <button
          key={mode}
          type="button"
          data-mode-option={mode}
          aria-label={label}
          title={label}
          aria-pressed={current === mode}
          onClick={() => window.setTheme?.(mode)}
        >
          <Icon />
        </button>
      ))}
    </div>
  );
}
