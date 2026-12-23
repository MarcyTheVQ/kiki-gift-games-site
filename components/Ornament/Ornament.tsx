"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { PICO8_PALETTE } from "@/lib/pico8";
import PixelSprite from "../PixelSprite";
import styles from "./Ornament.module.scss";

// 8x8 sprite. C = body, D = shade, H = highlight, L = cap
const SPRITE = [
  "...LL...",
  "..CCCC..",
  ".CHCCCC.",
  "CHCCCCCD",
  "CCCCCCCD",
  "CCCCCCDD",
  ".CCCCDD.",
  "..DDDD..",
];

const COMMON = { H: PICO8_PALETTE.WHITE, L: PICO8_PALETTE.LIGHT_GRAY };
const RED = { ...COMMON, C: PICO8_PALETTE.RED, D: PICO8_PALETTE.DARK_PURPLE };
const GREEN = { ...COMMON, C: PICO8_PALETTE.GREEN, D: PICO8_PALETTE.DARK_GREEN };

type OrnamentProps = {
  index: number;
  children?: ReactNode;
};

const Ornament = ({ index, children }: OrnamentProps) => {
  const palette = index % 2 === 1 ? RED : GREEN;
  const [twinkle] = useState(() => {
    const duration = 1.5 + Math.random() * 1.5;
    return { duration, delay: -Math.random() * duration };
  });

  return (
    <div
      className={styles.ornament}
      style={{
        animationDuration: `${twinkle.duration}s`,
        animationDelay: `${twinkle.delay}s`,
      }}
    >
      <PixelSprite rows={SPRITE} palette={palette} className={styles.sprite} />
      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default Ornament;
