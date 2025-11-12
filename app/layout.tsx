import "./globals.css"
import Navbar from "../components/Navbar"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Next CRUD (TypeScript)",
  description: "Frontend-only CRUD using Next.js 16 + Tailwind",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        <Navbar />
        <main className="max-w-5xl mx-auto px-3 sm:px-6 py-6 sm:py-10">{children}</main>
      </body>
    </html>
  )
}
