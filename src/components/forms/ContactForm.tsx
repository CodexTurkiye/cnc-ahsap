"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-black/5 dark:border-white/10 p-6 bg-white dark:bg-black">
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-secondary">Ad</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-md border border-black/10 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            placeholder="Adınız"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-secondary">E-posta</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-md border border-black/10 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            placeholder="ornek@mail.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-secondary">Mesaj</label>
          <textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            className="mt-1 w-full rounded-md border border-black/10 bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            placeholder="Mesajınız"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center rounded-md bg-primary text-white font-medium px-5 py-2.5 hover:opacity-90 disabled:opacity-60"
        >
          {status === "loading" ? "Gönderiliyor..." : "Gönder"}
        </button>
        {status === "success" && (
          <p className="text-green-600">Mesajınız başarıyla gönderildi.</p>
        )}
        {status === "error" && (
          <p className="text-red-600">Gönderim sırasında bir hata oluştu.</p>
        )}
      </div>
    </form>
  );
}


