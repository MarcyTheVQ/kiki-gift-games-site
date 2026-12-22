import type { ReactNode } from "react";
import { PICO8_PALETTE } from "@/lib/pico8";
import styles from "./Present.module.scss";

type PresentProps = {
  index: number;
  children?: ReactNode;
};

const Present = ({ index, children }: PresentProps) => {
  const variant = index % 2 === 1 ? styles.red : styles.green;

  return (
    <div className={`${styles.present} ${variant}`}>
      <div className={styles.lid} />
      <div className={styles.box}>
        <span className={styles.label} style={{ color: PICO8_PALETTE.BLACK }}>{children}</span>
      </div>
    </div>
  );
};

export default Present;
