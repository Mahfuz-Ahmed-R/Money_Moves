import type { Metadata } from "next";
import { SITE_URL } from "@/lib/supabase";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Money Moves",
  description:
    "Send a correction, question, or feedback to Money Moves.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <section className="block" id="contact">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h1>Contact Money Moves</h1>
            <p>
              A number that looks wrong, a guide that needs a correction, or a
              money question you want us to cover? Send a message and we will
              reply by email.
            </p>
          </div>
        </div>
        <p style={{ color: "var(--ink-soft)", maxWidth: "46rem" }}>
          Write directly to{" "}
          <strong>
            <a href="mailto:jhonskaul527@gmail.com">jhonskaul527@gmail.com</a>
          </strong>{" "}
          or use the form below — it opens your own email app with the message
          ready, and nothing is stored on this page.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}
