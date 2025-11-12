"use client";

import { useRouter } from "next/navigation";
import ContactForm from "../../components/ContactForm";
import { createContact } from "../../lib/storage";

export default function NewPage() {
  const router = useRouter();

  async function onSubmit(data: any) {
    createContact(data);
    router.push("/");
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">New Contact</h1>
      <ContactForm onSubmit={onSubmit} submitLabel="Create" />
    </div>
  );
}
