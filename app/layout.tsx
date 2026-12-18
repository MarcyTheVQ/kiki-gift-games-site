import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Snowfall from "@/components/Snowfall";

export const metadata: Metadata = {
  title: "Kiki's Gift Games",
  description: "Repo for kiki's 2026 gift games",
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body><Snowfall />{children}</body>
    </html>
  );
};

export default RootLayout;
