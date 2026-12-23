import type { ReactNode } from "react";
import { PICO8_PALETTE } from "@/lib/pico8";
import PixelSprite from "../PixelSprite";
import styles from "./Present.module.scss";

// 16x16 sprite. C = wrapping, D = wrapping shade, Y = ribbon, O = ribbon shade
const SPRITE = [
  "....YYY..YYY....",
  "...Y..YYYY..Y...",
  "....YYYOOYYY....",
  "CCCCCCCYYCCCCCCC",
  "CCCCCCCYYCCCCCCC",
  "DDDDDDDOODDDDDDD",
  ".CCCCCCYYCCCCCD.",
  ".CCCCCCYYCCCCCD.",
  ".CCCCCCYYCCCCCD.",
  ".CCCCCCYYCCCCCD.",
  ".CCCCCCYYCCCCCD.",
  ".CCCCCCYYCCCCCD.",
  ".CCCCCCYYCCCCCD.",
  ".CCCCCCYYCCCCCD.",
  ".CCCCCCYYCCCCCD.",
  ".DDDDDDOODDDDDD.",
];

const COMMON = { Y: PICO8_PALETTE.YELLOW, O: PICO8_PALETTE.ORANGE };
const RED = { ...COMMON, C: PICO8_PALETTE.RED, D: PICO8_PALETTE.DARK_PURPLE };
const GREEN = { ...COMMON, C: PICO8_PALETTE.GREEN, D: PICO8_PALETTE.DARK_GREEN };

type PresentProps = {
  index: number;
  children?: ReactNode;
};

const Present = ({ index, children }: PresentProps) => {
  const palette = index % 2 === 1 ? RED : GREEN;

  return (
    <div className={styles.present}>
      <PixelSprite rows={SPRITE} palette={palette} className={styles.sprite} />
      <span className={styles.label} style={{ color: PICO8_PALETTE.BLACK }}>{children}</span>
    </div>
  );
};

export default Present;
