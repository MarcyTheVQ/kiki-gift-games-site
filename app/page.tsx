"use client";

import MonthPicker from "@/components/MonthPicker";
import DayPicker from "@/components/DayPicker";
import { useBirthday } from "@/components/BirthdayContext";
import styles from "./page.module.scss";

const Home = () => {
  const { month, selectMonth, selectDay } = useBirthday();

  return (
    <main className={styles.main}>
      {month === null ? (
        <>
          <h1>Choose your birth month</h1>
          <MonthPicker setMonth={selectMonth} />
        </>
      ) : (
        <DayPicker month={month} setDay={selectDay} />
      )}
    </main>
  );
};

export default Home;
