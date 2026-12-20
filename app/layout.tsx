import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Snowfall from "@/components/Snowfall";
import { BirthdayProvider } from "@/components/BirthdayContext";

export const metadata: Metadata = {
  title: "Kiki's Gift Games",
  description: "Repo for kiki's 2026 gift games",
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body><Snowfall /><BirthdayProvider>{children}</BirthdayProvider></body>
    </html>
  );
};

export default RootLayout;
