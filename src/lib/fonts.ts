import localFont from "next/font/local";

export const fontMontserrat = localFont({
  src: "../app/fonts/GoogleSansFlex-latin.woff2",
  variable: "--font-montserrat",
  display: "swap",
  weight: "400 800",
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
