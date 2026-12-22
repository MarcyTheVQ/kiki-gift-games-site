"use client";

import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { getGame } from "@/lib/games";
import type { ReactNode } from "react";

type BirthdayContextValue = {
  month: number | null;
  day: number | null;
  selectMonth: (month: number) => void;
  selectDay: (day: number) => void;
  goHome: () => void;
};

const BirthdayContext = createContext<BirthdayContextValue | null>(null);

export const BirthdayProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const [month, setMonth] = useState<number | null>(null);
  const [day, setDay] = useState<number | null>(null);

  const selectMonth = (picked: number) => {
    setMonth(picked);
  };

  const selectDay = (picked: number) => {
    if (month === null) return;
    setDay(picked);
    const game = getGame(month, picked);
    router.push(game ? `/${game}` : "/game-not-found");
    setMonth(null);
    setDay(null);
  };

  const goHome = () => {
    setMonth(null);
    setDay(null);
    router.push("/");
  };

  return (
    <BirthdayContext.Provider value={{ month, day, selectMonth, selectDay, goHome }}>
      {children}
    </BirthdayContext.Provider>
  );
};

export const useBirthday = () => {
  const context = useContext(BirthdayContext);
  if (!context) {
    throw new Error("useBirthday must be used within a BirthdayProvider");
  }
  return context;
};
