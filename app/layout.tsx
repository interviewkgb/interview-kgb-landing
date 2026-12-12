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
    "AI-powered interview intelligence for experienced software engineers. Specialized AI agents and machine-learning analysis turn company research and candidate-reported experiences into ranked interview briefings. Join the Kickstarter early-access list.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Interview KGB",
    title: "Interview KGB — Interview Intelligence for Software Engineers",
    description:
      "AI-powered interview intelligence for experienced software engineers. Specialized AI agents and machine-learning analysis turn company research and candidate-reported experiences into ranked interview briefings. Join the Kickstarter early-access list.",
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
