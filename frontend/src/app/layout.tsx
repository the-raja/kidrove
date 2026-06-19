import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI & Robotics Summer Workshop | Kidrove",
  description: "A 4-week immersive online AI and robotics summer workshop for kids aged 8–14. Learn coding, build robots, and create the future with Kidrove.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="font-sans bg-bg-main text-text-main antialiased selection:bg-primary-purple selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
