import {
  Noto_Nastaliq_Urdu,
  Noto_Sans_Arabic,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_JP,
  Noto_Sans_KR,
  Noto_Sans_SC,
  Nunito,
  Source_Sans_3,
} from "next/font/google";
import type { SupportedLocale } from "./config";

export const displayFont = Nunito({
  variable: "--font-display",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["600", "700", "800"],
});

export const bodyFont = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "600", "700"],
});

const arabicFont = Noto_Sans_Arabic({
  variable: "--font-script",
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
});

const urduFont = Noto_Nastaliq_Urdu({
  variable: "--font-script",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

const japaneseFont = Noto_Sans_JP({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const hindiFont = Noto_Sans_Devanagari({
  variable: "--font-script",
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
});

const bengaliFont = Noto_Sans_Bengali({
  variable: "--font-script",
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
});

const koreanFont = Noto_Sans_KR({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const chineseFont = Noto_Sans_SC({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export function scriptFont(locale: SupportedLocale) {
  switch (locale) {
    case "ar":
      return arabicFont;
    case "ur":
      return urduFont;
    case "ja":
      return japaneseFont;
    case "hi":
      return hindiFont;
    case "bn":
      return bengaliFont;
    case "ko":
      return koreanFont;
    case "zh":
      return chineseFont;
    default:
      return null;
  }
}
