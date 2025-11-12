"use client"

import Link from "next/link"
import type { Contact } from "../lib/storage"

interface Props {
  contacts: Contact[]
  onDelete: (id: string) => void
}

export default function ContactList({ contacts, onDelete }: Props) {
  if (contacts.length === 0)
    return <div className="text-center text-slate-500">No contacts yet.</div>

  return (
    <div className="space-y-4">
      {contacts.map((c) => (
        <div
          key={c.id}
          className="bg-white p-4 rounded-md shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div className="flex-1">
            <div className="font-medium text-base sm:text-lg">{c.name}</div>
            <div className="text-sm text-slate-600 break-all">
              {c.email} · {c.phone}
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-2">
            <Link
              href={`/${c.id}/edit`}
              className="flex-1 sm:flex-none px-3 py-1 border rounded-md text-sm text-center"
            >
              Edit
            </Link>
            <button
              onClick={() => onDelete(c.id)}
              className="flex-1 sm:flex-none px-3 py-1 bg-rose-600 text-white rounded-md text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
