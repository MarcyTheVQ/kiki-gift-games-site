import type { ReactNode } from "react";
import styles from "./Ornament.module.scss";

const Ornament = ({ children }: { children?: ReactNode }) => {
  return (
    <div className={styles["bauble-hanger"]}>
      <div className={styles.thread} />
      <div className={styles.ring} />
      <div className={styles.crown} />
      <div className={styles.sphere}>{children}</div>
    </div>
  );
};

export default Ornament;
