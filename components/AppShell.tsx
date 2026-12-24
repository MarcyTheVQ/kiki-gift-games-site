"use client";

import type { ReactNode } from "react";
import Snowfall from "@/components/Snowfall";
import { BirthdayProvider } from "@/components/BirthdayContext";

const AppShell = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Snowfall />
      <BirthdayProvider>{children}</BirthdayProvider>
    </>
  );
};

export default AppShell;
