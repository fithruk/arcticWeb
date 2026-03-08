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
  title: "Snippet Vault",
  description:
    "є невеликим сервісом для збереження корисних фрагменті в (посилання/нотатки/команди) з тегами та пошуком ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-gray-50`}
      >
        <div className="m-auto min-h-screen max-w-6xl px-4 py-6">
          {children}
        </div>
      </body>
    </html>
  );
}
