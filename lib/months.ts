export enum Month {
  JANUARY = 1,
  FEBRUARY,
  MARCH,
  APRIL,
  MAY,
  JUNE,
  JULY,
  AUGUST,
  SEPTEMBER,
  OCTOBER,
  NOVEMBER,
  DECEMBER,
}

export const MONTHS: Record<number, { name: string; numDays: number }> = {
  [Month.JANUARY]: { name: "January", numDays: 31 },
  [Month.FEBRUARY]: { name: "February", numDays: 28 },
  [Month.MARCH]: { name: "March", numDays: 31 },
  [Month.APRIL]: { name: "April", numDays: 30 },
  [Month.MAY]: { name: "May", numDays: 31 },
  [Month.JUNE]: { name: "June", numDays: 30 },
  [Month.JULY]: { name: "July", numDays: 31 },
  [Month.AUGUST]: { name: "August", numDays: 31 },
  [Month.SEPTEMBER]: { name: "September", numDays: 30 },
  [Month.OCTOBER]: { name: "October", numDays: 31 },
  [Month.NOVEMBER]: { name: "November", numDays: 30 },
  [Month.DECEMBER]: { name: "December", numDays: 31 },
};
