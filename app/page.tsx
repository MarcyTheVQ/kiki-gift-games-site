"use client";

import MonthPicker from "@/components/MonthPicker";
import DayPicker from "@/components/DayPicker";
import HomeButton from "@/components/HomeButton/HomeButton";
import { useBirthday } from "@/components/BirthdayContext";
import { PICO8_PALETTE } from "@/lib/pico8";
import styles from "./page.module.scss";

const Home = () => {
  const { month, selectMonth, selectDay } = useBirthday();

  return (
    <main className={styles.main}>
      {month === null ? (
        <>
          <h1 className={styles.title} style={{ color: PICO8_PALETTE.LIGHT_GRAY }}>Choose your birth month</h1>
          <MonthPicker setMonth={selectMonth} />
        </>
      ) : (
        <>
          <h1 className={styles.title} style={{ color: PICO8_PALETTE.LIGHT_GRAY }}>Choose your birth day</h1>
          <DayPicker month={month} setDay={selectDay} />
          <div style={{ marginTop: "1.5rem" }}>
            <HomeButton />
          </div>
        </>
      )}
    </main>
  );
};

export default Home;
