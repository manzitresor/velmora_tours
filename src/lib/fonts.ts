import { DM_Sans, Newsreader } from "next/font/google";

export const newsreader = Newsreader({
  subsets: ["latin"],
  // Optical sizing gives large headings a finer, sharper cut.
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});
