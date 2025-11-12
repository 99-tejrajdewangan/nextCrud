"use client"

import { useState } from "react"
import type { Contact } from "../lib/storage"

interface Props {
  initial?: Omit<Contact, "id">
  onSubmit: (data: Omit<Contact, "id">) => Promise<void> | void
  submitLabel?: string
}

export default function ContactForm({
  initial = { name: "", email: "", phone: "" },
  onSubmit,
  submitLabel = "Save",
}: Props) {
  const [form, setForm] = useState(initial)
  const [saving, setSaving] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto bg-white p-5 sm:p-8 rounded-md shadow-sm">
      <div>
        <label className="block text-sm font-medium mb-1">Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="block w-full rounded-md border border-slate-300 px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          type="email"
          required
          className="block w-full rounded-md border border-slate-300 px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Phone</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="block w-full rounded-md border border-slate-300 px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="w-full sm:w-auto px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700 transition disabled:opacity-60"
      >
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  )
}
