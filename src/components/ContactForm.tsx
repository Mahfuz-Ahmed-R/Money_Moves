"use client";

import { useState } from "react";
import { getSupabaseClient } from "@/lib/supabase";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [errName, setErrName] = useState("");
  const [errEmail, setErrEmail] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitErr, setSubmitErr] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    const m = msg.trim();
    let ok = true;

    if (!n) {
      setErrName("Please tell us your name.");
      ok = false;
    } else {
      setErrName("");
    }

    if (!/.+@.+\..+/.test(em)) {
      setErrEmail("Please enter a valid email address.");
      ok = false;
    } else {
      setErrEmail("");
    }

    if (m.length < 10) {
      setErrMsg("Please write a few words (at least 10 characters).");
      ok = false;
    } else {
      setErrMsg("");
    }

    if (!ok) return;

    setSending(true);
    setSubmitErr("");
    try {
      const sb = getSupabaseClient();
      const { error } = await sb.from("contact_messages").insert({
        site: "money-moves",
        name: n.slice(0, 100),
        email: em.slice(0, 200),
        message: m.slice(0, 4000),
        status: "new",
      });
      if (error) {
        setSubmitErr("Could not send your message right now. Please try again.");
        return;
      }
      setName("");
      setEmail("");
      setMsg("");
      setSent(true);
    } catch {
      setSubmitErr("Network error while sending. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <form className="contact" onSubmit={handleSubmit} noValidate>
        <label>
          Your name
          <input
            type="text"
            autoComplete="name"
            placeholder="e.g. Alex"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <span className="err">{errName}</span>
        </label>

        <label>
          Your email
          <input
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <span className="err">{errEmail}</span>
        </label>

        <label>
          Message
          <textarea
            rows={5}
            placeholder="Tell us the guide, the number, or the question…"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
          <span className="err">{errMsg}</span>
        </label>

        <div>
          <button className="btn btn-green" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </button>
        </div>
        {submitErr && <span className="err">{submitErr}</span>}
      </form>

      {sent && (
        <div className="contact-ok" role="status">
          <b>Message received.</b> Thanks for reaching out — we&apos;ll get back to you soon.
        </div>
      )}
    </>
  );
}
