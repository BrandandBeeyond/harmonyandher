import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import AosProvider from "./components/AosProvider";

const headingFont = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const paraFont = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://harmonyandher.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Harmony & Her | Women's Harmony Coach Rupali Surana | Touchwood Bliss, Igatpuri",
    template: "%s",
  },
  description:
    "Harmony & Her by Rupali Surana, Women's Harmony Coach and certified ice bath facilitator. Women's wellness retreats and ice bath experiences at Touchwood Bliss, Igatpuri, near Nashik, Mumbai and Pune.",
  keywords: [
    "Harmony & Her", "Rupali Surana", "Women's Harmony Coach", "Touchwood Bliss", "Igatpuri",
    "ice bath for women", "women's wellness retreat", "ice bath near Mumbai", "ice bath near Nashik",
  ],
  openGraph: {
    siteName: "Harmony & Her",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${paraFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          <AosProvider>{children}</AosProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
