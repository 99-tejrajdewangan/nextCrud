export type Contact = {
  id: string
  name: string
  email: string
  phone: string
}

const KEY = "contacts_v1"

export function getAllContacts(): Contact[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveAllContacts(list: Contact[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function createContact(data: Omit<Contact, "id">): Contact {
  const list = getAllContacts()
  const newContact: Contact = { id: Date.now().toString(), ...data }
  list.unshift(newContact)
  saveAllContacts(list)
  return newContact
}

export function updateContact(id: string, updates: Partial<Contact>): Contact | null {
  const list = getAllContacts()
  const idx = list.findIndex((c) => c.id === id)
  if (idx === -1) return null
  list[idx] = { ...list[idx], ...updates }
  saveAllContacts(list)
  return list[idx]
}

export function deleteContact(id: string) {
  const list = getAllContacts().filter((c) => c.id !== id)
  saveAllContacts(list)
}

export function getContact(id: string): Contact | null {
  const list = getAllContacts()
  return list.find((c) => c.id === id) || null
}
