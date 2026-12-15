"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/site.config";

// Submissions go straight to Formpit: no API route, no server code.
// Get a free form id at https://formpit.com and set NEXT_PUBLIC_FORMPIT_FORM_ID.
const ENDPOINT = `https://formpit.com/f/${site.formpitFormId}`;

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

  if (status.state === "sent") {
    return (
      <div className="sent" role="status">
        <h3>Thanks, your message is on its way.</h3>
        <p>I&apos;ll reply by email within one working day.</p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus({ state: "idle" })}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    // action + method keep the form working before JavaScript loads.
    <form action={ENDPOINT} method="POST" onSubmit={onSubmit}>
      <div className="row">
        <label>
          Name
          <input type="text" name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required spellCheck={false} />
        </label>
      </div>
      <div className="row">
        <label>
          Project type
          <select name="topic" defaultValue={site.contact.topics[0]}>
            {site.contact.topics.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>
          Budget
          <select name="budget" defaultValue="Not sure yet">
            {site.contact.budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows={5} required maxLength={5000} placeholder="What are you building, and when do you need it?" />
      </label>

      {/* Subject line of the email you receive */}
      <input type="hidden" name="_subject" value={`New enquiry from ${site.name}'s website`} />
      {/* Honeypot: bots fill this in, people never see it */}
      <input type="text" name="_gotcha" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button type="submit" className="btn btn-block" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="status error" role="status" aria-live="polite">
        {status.state === "error" && `${status.message} Please try again.`}
      </p>
    </form>
  );
}
