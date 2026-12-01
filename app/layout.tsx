import type { Metadata } from "next";
import { ZCOOL_XiaoWei } from "next/font/google";
import "./globals.css";

const brandFont = ZCOOL_XiaoWei({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-brand",
});

export const metadata: Metadata = {
  title: "Pandit Dr. Pravin Godkhindi | The Voice of the Bansuri",
  description:
    "Explore the music, journey, performances and Bansuri classes of Pandit Dr. Pravin Godkhindi, torchbearer of the Godkhindi Gharana.",
  icons: { icon: "/images/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={brandFont.variable}>
      <body>{children}</body>
    </html>
  );
}
