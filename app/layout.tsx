import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cinematic Rabbit-Child Portrait",
  description:
    "An ultra-realistic cinematic portrait study of a gentle rabbit-child hybrid captured in soft, lifelike light."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
