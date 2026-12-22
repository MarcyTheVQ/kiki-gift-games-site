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
  const delay = ((index - 1) % 3) * 0.5;

  return (
    <div
      className={`${styles.ornament} ${variant}`}
      style={{ transform: `rotate(${rotation}deg)`, animationDelay: `${delay}s` }}
    >
      <div className={styles.hook} />
      {children}
    </div>
  );
};

export default Ornament;
