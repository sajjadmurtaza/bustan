import type { Metadata, Viewport } from "next";
import { Nunito, Source_Sans_3 } from "next/font/google";
import { AppProvider } from "@/components/app-provider";
import { DevTools } from "@/components/dev/dev-tools";
import "./globals.css";

const display = Nunito({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bustan — Grow Curious. Grow Capable. Grow With Deen.",
  description:
    "Short real-world missions that help Muslim children think, create, explore, move, and grow beautiful character.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full bg-cream font-sans text-navy">
        <AppProvider>
          {children}
          <DevTools />
        </AppProvider>
      </body>
    </html>
  );
}
