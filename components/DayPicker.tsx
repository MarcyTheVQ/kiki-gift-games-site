// 1- 31 days as ornaments. Some title text that says "choose your birth day"
// Some days will be hidden/removed based on the selected month


"use client";

import { MONTHS } from "@/lib/months";
import Day from "./Day";
import { useMemo } from "react";

type DayPickerProps = {
  month: number;
  setDay: (day: number) => void;
};

const DayPicker = ({month, setDay}: DayPickerProps) => {

  const daysList = useMemo(
    () => Array.from({ length: MONTHS[month].numDays }, (_, i) => i + 1),
    [month]
  );

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(6rem, 1fr))",
          justifyItems: "center",
          gap: "0.5rem",
          maxWidth: "48rem",
          margin: "0 auto",
        }}
      >
        {daysList.map((day) => <Day key={`DayPicker-${month}-${day}`} day={day} setDay={setDay} />)}
      </div>
    </div>
  );
};

export default DayPicker;
