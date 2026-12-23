"use client";

import { MONTHS } from "@/lib/months";
import Month from "./Month";

const monthsList = Object.entries(MONTHS).map(([num, { name }]) => ({ num: Number(num), name }));


type MonthPickerProps = {
  setMonth: (month: number) => void;
};

const MonthPicker = ({ setMonth }: MonthPickerProps) => {

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(10.5rem, 1fr))",
          justifyItems: "center",
          alignItems: "end",
          gap: "1rem 0.5rem",
          maxWidth: "40rem",
          margin: "0 auto",
        }}
      >
        {monthsList.map(({ num, name }, index) => (
          <Month
            key={`MonthPicker-${num}`}
            name={name}
            month={num}
            index={index}
            setMonth={setMonth}
          />
        ))}
      </div>
    </div>
  );
};

export default MonthPicker;
