"use client";

import { useEffect, useState } from "react";
import { getAllContacts, deleteContact, type Contact } from "../lib/storage";
import ContactList from "../components/ContactList";

export default function HomePage() {
  const [contacts, setContacts] = useState<Contact[]>([]);

  useEffect(() => {
    setContacts(getAllContacts());
  }, []);

  function handleDelete(id: string) {
    if (!confirm("Delete this contact?")) return;
    deleteContact(id);
    setContacts(getAllContacts());
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Contacts</h1>
      <ContactList contacts={contacts} onDelete={handleDelete} />
    </div>
  );
}
