"use client";

import { useBirthday } from "@/components/BirthdayContext";
import { PICO8_PALETTE } from "@/lib/pico8";
import styles from "./HomeButton.module.scss";

const HomeButton = () => {
  const { goHome } = useBirthday();

  return (
    <button
      type="button"
      onClick={goHome}
      className={styles.homeButton}
      style={{ color: PICO8_PALETTE.PEACH }}
    >
      <span className={styles.arrow} aria-hidden="true" />
      back to home
    </button>
  );
};

export default HomeButton;
