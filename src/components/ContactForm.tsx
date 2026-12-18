"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [errName, setErrName] = useState("");
  const [errEmail, setErrEmail] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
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

    const body = encodeURIComponent(`${m}\n\n— ${n} (${em})`);
    window.location.href = `mailto:jhonskaul527@gmail.com?subject=${encodeURIComponent(
      `Money Moves message from ${n}`
    )}&body=${body}`;
    setSent(true);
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
          <button className="btn btn-green" type="submit">
            Open in my email app
          </button>
        </div>
      </form>

      {sent && (
        <div className="contact-ok" role="status">
          <b>Message ready.</b> Your email app should have opened with your
          message filled in — press send there and we will get back to you.
        </div>
      )}
    </>
  );
}
