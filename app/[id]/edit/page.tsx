"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import ContactForm from "../../../components/ContactForm";
import { getContact, updateContact } from "../../../lib/storage";
import type { Contact } from "../../../lib/storage";

export default function EditPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [initial, setInitial] = useState<Omit<Contact, "id"> | null>(null);

  useEffect(() => {
    if (!id) return;
    const c = getContact(id);
    if (!c) {
      alert("Contact not found");
      router.push("/");
      return;
    }
    setInitial({ name: c.name, email: c.email, phone: c.phone });
  }, [id]);

  async function onSubmit(data: Omit<Contact, "id">) {
    updateContact(id, data);
    router.push("/");
  }

  if (!initial) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Edit Contact</h1>
      <ContactForm initial={initial} onSubmit={onSubmit} submitLabel="Update" />
    </div>
  );
}
