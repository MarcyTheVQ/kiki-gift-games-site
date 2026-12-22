"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import styles from "./Ornament.module.scss";

const ROTATIONS = [-5, 10, -10];

type OrnamentProps = {
  index: number;
  children?: ReactNode;
};

const Ornament = ({ index, children }: OrnamentProps) => {
  const variant = index % 2 === 1 ? styles.red : styles.green;
  const rotation = ROTATIONS[(index - 1) % 3];
  const [twinkle] = useState(() => {
    const duration = 1.5 + Math.random() * 1.5;
    return { duration, delay: -Math.random() * duration };
  });

  return (
    <div
      className={`${styles.ornament} ${variant}`}
      style={{
        transform: `rotate(${rotation}deg)`,
        animationDuration: `${twinkle.duration}s`,
        animationDelay: `${twinkle.delay}s`,
      }}
    >
      <div className={styles.hook} />
      {children}
    </div>
  );
};

export default Ornament;
