"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Contact } from "./page";

type Props = {
  initialContacts: Contact[];
};

export default function ContactsClient({ initialContacts }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function loadContacts() {
    const { data, error } = await supabase
      .from("contacts")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10);

    if (error) {
      setStatus(`Fehler beim Laden: ${error.message}`);
      return;
    }
    setContacts((data as Contact[]) ?? []);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setStatus("");

    const { error } = await supabase.from("contacts").insert({
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
    });

    if (error) {
      setStatus(`Fehler beim Speichern: ${error.message}`);
      setIsLoading(false);
      return;
    }

    setStatus("Anfrage erfolgreich gespeichert.");
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
    await loadContacts();
    setIsLoading(false);
  }

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ marginBottom: "1rem" }}>Kasapoglu Kontakt (Supabase Demo)</h1>
      <p style={{ marginBottom: "1.5rem", opacity: 0.8 }}>
        Dieses Formular speichert in <code>public.contacts</code>.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "0.75rem",
          padding: "1rem",
          border: "1px solid #ddd",
          borderRadius: 10,
          marginBottom: "1.5rem",
        }}
      >
        <input
          placeholder="Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: "0.65rem" }}
        />
        <input
          type="email"
          placeholder="E-Mail *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "0.65rem" }}
        />
        <input
          placeholder="Telefon"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ padding: "0.65rem" }}
        />
        <input
          placeholder="Betreff"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{ padding: "0.65rem" }}
        />
        <textarea
          placeholder="Nachricht *"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
          style={{ padding: "0.65rem" }}
        />
        <button
          type="submit"
          disabled={isLoading}
          style={{ padding: "0.75rem", fontWeight: 700, cursor: "pointer" }}
        >
          {isLoading ? "Speichern..." : "Speichern"}
        </button>
      </form>

      {status && <p style={{ marginBottom: "1rem" }}>{status}</p>}

      <h2 style={{ marginBottom: "0.75rem" }}>Letzte Einträge</h2>
      <div style={{ display: "grid", gap: "0.6rem" }}>
        {contacts.length === 0 && <p>Keine Einträge gefunden.</p>}
        {contacts.map((contact) => (
          <article
            key={contact.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: "0.8rem",
            }}
          >
            <strong>{contact.name}</strong> ({contact.email})
            <div style={{ marginTop: "0.35rem", opacity: 0.85 }}>
              {contact.subject || "Ohne Betreff"}
            </div>
            <div style={{ marginTop: "0.35rem" }}>{contact.message}</div>
            <small style={{ opacity: 0.7 }}>
              {new Date(contact.created_at).toLocaleString("de-DE")}
            </small>
          </article>
        ))}
      </div>
    </main>
  );
}
