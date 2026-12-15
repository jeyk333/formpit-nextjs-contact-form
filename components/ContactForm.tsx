"use client";

import { useState, type FormEvent } from "react";

// Set NEXT_PUBLIC_FORMPIT_FORM_ID in .env.local (or in your Vercel project settings).
// Get a form id for free at https://formpit.com
const FORM_ID = process.env.NEXT_PUBLIC_FORMPIT_FORM_ID || "YOUR_FORM_ID";
const ENDPOINT = `https://formpit.com/f/${FORM_ID}`;

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      form.reset();
      setStatus({ state: "sent" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    // action + method keep the form working before JavaScript loads.
    <form action={ENDPOINT} method="POST" onSubmit={onSubmit}>
      <label>
        Name
        <input type="text" name="name" autoComplete="name" required maxLength={100} />
      </label>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required maxLength={5000} />
      </label>

      {/* Subject line of the email you receive */}
      <input type="hidden" name="_subject" value="New message from my website" />
      {/* Honeypot: bots fill this in, people never see it */}
      <input type="text" name="_gotcha" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button type="submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending..." : "Send message"}
      </button>
      <p className={`status ${status.state === "sent" ? "ok" : status.state === "error" ? "error" : ""}`} role="status" aria-live="polite">
        {status.state === "sent" && "Thanks! Your message was sent."}
        {status.state === "error" && `${status.message} Please try again.`}
      </p>
    </form>
  );
}
