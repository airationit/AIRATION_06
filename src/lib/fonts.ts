import localFont from "next/font/local";
import { Geist_Mono, Lora, Montserrat, Poppins } from "next/font/google";

export const fontMontserrat = localFont({
  src: "../app/fonts/GoogleSansFlex-latin.woff2",
  variable: "--font-montserrat",
  display: "swap",
  weight: "400 800",
});

export const fontPoppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const fontLora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const fontSans = localFont({
  src: [
    {
      path: "../app/fonts/GoogleSansFlex-latin.woff2",
      style: "normal",
    },
    {
      path: "../app/fonts/GoogleSansFlex-latin-ext.woff2",
      style: "normal",
    },
  ],
  variable: "--font-google-sans-flex",
  display: "swap",
  weight: "100 900",
});

export const fontMono = localFont({
  src: "../app/fonts/GeistMono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});
