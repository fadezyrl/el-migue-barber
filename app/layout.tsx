import type { Metadata } from "next";
import {
  Big_Shoulders,
  Instrument_Serif,
  Manrope,
} from "next/font/google";
import { LocaleShell } from "@/components/layout/LocaleShell/LocaleShell";
import { LocaleProvider } from "@/context/LocaleContext";
import { es } from "@/data/dictionaries/es";
import "./globals.css";
import "./el-migue.css";

const display = Big_Shoulders({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["800", "900"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: es.meta.title,
  description: es.meta.description,
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html
      lang="es"
      className={`${display.variable} ${serif.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LocaleProvider>
          <LocaleShell>{children}</LocaleShell>
        </LocaleProvider>
      </body>
    </html>
  );
};

export default RootLayout;
