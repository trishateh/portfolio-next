"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import styles from "./site.module.css";

// The game is only downloaded once someone asks for it.
const TetrisPanel = dynamic(() => import("./TetrisPanel"), { ssr: false });

export default function TetrisToggle() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="tetris"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Put Tetris away" : "Fancy a game of Tetris?"}
      </button>
      <div id="tetris" className={styles.game} hidden={!open}>
        {open && <TetrisPanel />}
      </div>
    </>
  );
}
