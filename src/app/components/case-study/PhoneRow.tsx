"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./phone.module.css";

// The phones scroll sideways when they don't all fit. Only then does the row
// need to take focus, so that the arrow keys can scroll it.
export default function PhoneRow({ alt, children }: { alt: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const element = row.current;
    if (!element) return;
    const observer = new ResizeObserver(() =>
      setScrolls(element.scrollWidth > element.clientWidth),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={row}
      className={styles.row}
      role="img"
      aria-label={alt}
      tabIndex={scrolls ? 0 : undefined}
    >
      {children}
    </div>
  );
}
