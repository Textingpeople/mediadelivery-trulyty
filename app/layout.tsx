import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trulyty — Money Clarity for Every Employee",
  description: "Trulyty is a workplace money-habits program: short financial-literacy lessons, a simple budget planner and bill-due reminders employees set themselves.",
  keywords: "financial literacy, money habits, budget planner, bill reminders, employee benefit, workplace financial education",
  openGraph: {
    title: "Trulyty — Money Clarity for Every Employee",
    description: "Trulyty is a workplace money-habits program: short financial-literacy lessons, a simple budget planner and bill-due reminders employees set themselves.",
    siteName: "Trulyty",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [],
    shortcut: [],
    apple: [],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
