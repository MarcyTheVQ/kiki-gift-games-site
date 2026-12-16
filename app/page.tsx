"use client";

import { useState } from "react";
import MonthPicker from "@/components/MonthPicker";
import DayPicker from "@/components/DayPicker";
import styles from "./page.module.scss";

const Home = () => {
  const [month, setMonth] = useState<number | null>(null);

  return (
    <main className={styles.main}>
      {month === null ? (
        <>
          <h1>Choose your birth month</h1>
          <MonthPicker setMonth={setMonth} />
        </>
      ) : (
        <DayPicker month={month} />
      )}
    </main>
  );
};

export default Home;
