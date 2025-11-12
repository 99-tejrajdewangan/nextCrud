"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-2 sm:gap-0">
        <Link href="/" className="font-semibold text-lg text-sky-700">
          NextCRUD
        </Link>
        <Link
          href="/new"
          className="w-full sm:w-auto text-center px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700 transition"
        >
          + New Contact
        </Link>
      </div>
    </nav>
  )
}