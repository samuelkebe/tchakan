"use client";

import { useState } from "react";
import { buildWhatsAppUrl, openWhatsApp } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const subjects = ["Question sur un produit", "Suivi de commande", "Taille et conseil", "Collaboration", "Autre"];

export function ContactForm() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState(subjects[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 5) {
      setError("Indique ton nom et ton message.");
      return;
    }
    setError("");
    openWhatsApp(
      buildWhatsAppUrl(`Bonjour TCHAKAN !\n\n*Objet :* ${subject}\n*Nom :* ${name.trim()}\n\n${message.trim()}`),
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold">
          Nom
        </label>
        <input id="contact-name" className="input" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold">
          Objet
        </label>
        <select id="contact-subject" className="input" value={subject} onChange={(e) => setSubject(e.target.value)}>
          {subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">
          Message
        </label>
        <textarea id="contact-message" className="input min-h-36 resize-y" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      {error && (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-whatsapp w-full">
        <WhatsAppIcon className="h-5 w-5" /> Envoyer sur WhatsApp
      </button>
    </form>
  );
}
