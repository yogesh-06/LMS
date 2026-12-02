"use client";
import type { Metadata } from "next";
import { Josefin_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./utils/TheameProvider";
import { Providers } from "./Provider";
import { SessionProvider } from "next-auth/react";

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  subsets: ["latin"],
});

const josefin = Josefin_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-josefin",
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "ELearning | Online Learning Platform",
//   description:
//     "ELearning is a platform that provides online courses and educational resources for learners of all ages.",
// };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${josefin.variable} min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased duration-300`}
      >
        <Providers>
          <SessionProvider>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
              {children}
            </ThemeProvider>
          </SessionProvider>
        </Providers>
      </body>
    </html>
  );
}
