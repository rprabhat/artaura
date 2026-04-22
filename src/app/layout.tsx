import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "Artaura - Community Art Platform",
  description: "A community-driven platform for artists",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="bg-white border-b border-zinc-200">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-8">
                <Link href="/" className="text-xl font-bold text-zinc-900">
                  Artaura
                </Link>
                <div className="hidden md:flex items-center gap-6">
                  <Link href="/gallery" className="text-sm text-zinc-600 hover:text-zinc-900">
                    Gallery
                  </Link>
                  <Link href="/impact" className="text-sm text-zinc-600 hover:text-zinc-900">
                    Impact
                  </Link>
                  <Link href="/submit" className="text-sm text-zinc-600 hover:text-zinc-900">
                    Submit
                  </Link>
                  <Link href="/vote" className="text-sm text-zinc-600 hover:text-zinc-900">
                    Vote
                  </Link>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Link href="/dashboard/artist" className="text-sm text-zinc-600 hover:text-zinc-900">
                  Artist Dashboard
                </Link>
                <Link href="/dashboard/council" className="text-sm text-zinc-600 hover:text-zinc-900">
                  Council
                </Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}