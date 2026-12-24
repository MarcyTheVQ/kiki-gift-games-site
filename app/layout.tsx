import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import ClientOnly from "@/components/ClientOnly";

export const metadata: Metadata = {
  title: "Kiki's Gift Games",
  description: "Repo for kiki's 2026 gift games",
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body><ClientOnly>{children}</ClientOnly></body>
    </html>
  );
};

export default RootLayout;
