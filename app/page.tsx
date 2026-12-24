"use client";

import MonthPicker from "@/components/MonthPicker";
import DayPicker from "@/components/DayPicker";
import PageHeader from "@/components/PageHeader/PageHeader";
import { useBirthday } from "@/components/BirthdayContext";
import styles from "./page.module.scss";

const Home = () => {
  const { month, selectMonth, selectDay } = useBirthday();

  return (
    <main className={styles.main}>
      {month === null ? (
        <>
          <div className={styles.header}>
            <PageHeader title="Choose your birth month" showBack={false} />
          </div>
          <MonthPicker setMonth={selectMonth} />
        </>
      ) : (
        <>
          <div className={styles.header}>
            <PageHeader title="Choose your birth day" />
          </div>
          <DayPicker month={month} setDay={selectDay} />
        </>
      )}
    </main>
  );
};

export default Home;
