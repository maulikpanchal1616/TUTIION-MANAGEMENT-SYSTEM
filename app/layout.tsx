import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Knowledge Group Tuition | Premium Management Platform",
  description: "Modern SaaS platform for professional tuition classes and student management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className={`${jakarta.variable} font-sans min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-500/30`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
