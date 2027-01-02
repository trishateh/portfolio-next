"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { socials } from "@/lib/site";
import styles from "./contact.module.css";

type Status = "idle" | "sending" | "sent" | "failed";

// Netlify picks the form up from public/__forms.html. Keep the field names
// here and there the same, or messages will arrive with parts missing.
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const result = useRef<HTMLParagraphElement>(null);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new URLSearchParams();
    new FormData(form).forEach((value, name) => fields.append(name, String(value)));

    setStatus("sending");
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: fields.toString(),
      });
      if (!response.ok) throw new Error(`Form returned ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
    result.current?.focus();
  }

  return (
    <form
      name="contact"
      method="post"
      action="/__forms.html"
      onSubmit={send}
      className={styles.form}
      aria-labelledby="message-heading"
    >
      <input type="hidden" name="form-name" value="contact" />
      <div className={styles.pair}>
        <div>
          <label htmlFor="contact-email">Your email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="field"
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            className="field"
            placeholder="What’s it about?"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" required rows={3} className="field" />
      </div>
      <div className={styles.end}>
        <button type="submit" className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p>
          Or find me on <Out href={socials.linkedin}>LinkedIn</Out> or{" "}
          <Out href={socials.github}>GitHub</Out>.
        </p>
        <p ref={result} tabIndex={-1} role="status" className={styles.result}>
          {status === "sent" && "Sent. Thanks for writing, I’ll get back to you."}
          {status === "failed" && (
            <span className={styles.failed}>
              That didn’t send. Try again, or message me on{" "}
              <Out href={socials.linkedin}>LinkedIn</Out>.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
