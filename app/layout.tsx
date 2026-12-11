import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Interview KGB",
    default: "Interview KGB — Interview Intelligence for Software Engineers",
  },
  description:
    "Investigate companies, discover documented interview experiences and prepare strategically for your next technical interview with Interview KGB.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Interview KGB",
    title: "Interview KGB — Interview Intelligence for Software Engineers",
    description:
      "Investigate companies, discover documented interview experiences and prepare strategically for your next technical interview with Interview KGB.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-accent-emerald selection:text-accent-emerald-dark">
        {children}
      </body>
    </html>
  );
}
