import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ogo Ozegbe & Company | Estate Surveyors & Valuers",
  description: "Professional property valuation, real estate agency and property consultancy in Lagos, Abuja and Port Harcourt. Established 1993.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Ogo Ozegbe & Company",
    description: "Real estate expertise. Built on trust since 1993.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
