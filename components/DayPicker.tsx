// 1- 31 days as ornaments. Some title text that says "choose your birth day"
// Some days will be hidden/removed based on the selected month


"use client";

import { useSearchParams } from "next/navigation";
import { MONTHS } from "@/lib/months";
import Day from "./Day";
import { useMemo } from "react";

type DayPickerProps = {
  month: number;
};

const DayPicker = ({month}: DayPickerProps) => {

  const daysList = useMemo(
    () => Array.from({ length: MONTHS[month].numDays }, (_, i) => i + 1),
    [month]
  );

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(3rem, 1fr))",
          gap: "0.5rem",
          maxWidth: "30rem",
          margin: "0 auto",
        }}
      >
        {daysList.map((day) => <Day key={`DayPicker-${month}-${day}`} month={month} day={day} />)}
      </div>
    </div>
  );
};

export default DayPicker;
