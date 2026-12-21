import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pinska Icecream — Life is short. Eat the ice cream.",
  description:
    "Small-batch ice cream made with real fruit, big-hearted ingredients, and a whole lot of joy.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
