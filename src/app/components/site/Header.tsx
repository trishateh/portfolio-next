"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./icons";
import styles from "./site.module.css";

const links = [
  { label: "Story", hash: "#story" },
  { label: "Hiring?", hash: "#hiring" },
  { label: "Work", hash: "#projects" },
  { label: "Contact", hash: "#contact" },
];

// Sits on the page at the top, tucks away while reading down, and comes back
// on a solid bar as soon as you scroll up. `onBlack` is for pages that open on
// the black wall, where the logo has to be light in both themes.
export default function Header({ onBlack = false }: { onBlack?: boolean }) {
  const [bar, setBar] = useState<"top" | "hidden" | "shown">("top");
  const [open, setOpen] = useState(false);
  // The section being read, on the home page.
  const [current, setCurrent] = useState<string | null>(null);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const locate = () => {
      const line = window.innerHeight / 4;
      const sections = links.flatMap(({ hash }) => {
        const top = document.querySelector(`main ${hash}`)?.getBoundingClientRect().top;
        return top === undefined ? [] : { hash, top };
      });
      // At the very end of a tall window, the last sections can't scroll up to
      // the line. Go by the link that was followed, as long as it's in view.
      const end = window.scrollY + window.innerHeight >= document.body.scrollHeight - 2;
      const linked = sections.find(
        ({ hash, top }) => hash === window.location.hash && top >= 0 && top < window.innerHeight,
      );
      const read = sections.filter(({ top }) => top < line).pop();
      setCurrent(((end && linked) || read)?.hash ?? null);
    };
    const onScroll = () => {
      const y = window.scrollY;
      locate();
      if (y < 24) setBar("top");
      else if (Math.abs(y - last) < 6) return;
      else setBar(y > last && y > 200 ? "hidden" : "shown");
      last = y;
    };
    // A reload or a link to a section can start part-way down the page.
    if (last >= 24) setBar("hidden");
    locate();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", locate);
    window.addEventListener("hashchange", locate);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", locate);
      window.removeEventListener("hashchange", locate);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={styles.header} data-bar={open ? "shown" : bar} data-on-black={onBlack}>
      <Link href="/" className={styles.logo} aria-label="Trisha Teh, home">
        <Logo />
        <span>Trisha Teh</span>
      </Link>

      <button
        ref={menuButton}
        type="button"
        className={styles.menuButton}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <nav id="site-menu" aria-label="Main" className={styles.nav} data-open={open}>
        {links.map(({ label, hash }) =>
          // On the home page these are plain links: the browser then moves
          // keyboard focus to the section as well, which Link doesn't do.
          pathname === "/" ? (
            <a
              key={hash}
              href={hash}
              aria-current={current === hash ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ) : (
            <Link key={hash} href={`/${hash}`}>
              {label}
            </Link>
          ),
        )}
      </nav>

      <ThemeToggle />
    </header>
  );
}
