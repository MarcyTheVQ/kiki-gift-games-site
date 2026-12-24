"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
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
  const pathname = usePathname();
  const [month, setMonth] = useState<number | null>(null);
  const [day, setDay] = useState<number | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setMonth(null);
      setDay(null);
    }
  }, [pathname]);

  const selectMonth = (picked: number) => {
    setMonth(picked);
  };

  const selectDay = (picked: number) => {
    if (month === null) return;
    setDay(picked);
    const game = getGame(month, picked);
    if (!game) {
      router.push("/game-not-found");
    } else if (window.matchMedia("(pointer: coarse)").matches) {
      window.location.assign(`https://www.lexaloffle.com/bbs/?pid=${game.pid}`);
    } else {
      router.push(`/${game.pid}`);
    }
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
