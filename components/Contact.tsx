
"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";

const fieldClass =
  "w-full rounded-2xl border-2 border-petal bg-white/90 px-4 py-3 text-mauve outline-none transition placeholder:text-mauve/40 focus:border-rose focus:ring-4 focus:ring-bubble/40 dark:border-mauve dark:bg-plum dark:text-petal dark:placeholder:text-petal/40 dark:focus:border-bubble dark:focus:ring-berry/40";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");


const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (sending) return;

  setSending(true);
  setError("");

  const form = e.currentTarget;
  const data = new FormData(form);
  const visitorName = String(data.get("name") ?? "");

  data.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY!);
  data.append("subject", `New portfolio enquiry from ${visitorName}`);
  data.append("from_name", "Pallavi's Portfolio");

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: data,
    });

    const result = await response.json();

    if (response.ok && result.success) {
      setName(visitorName);
      setSent(true);
      form.reset();
    } else {
      setError(
        result.message || "Something went wrong. Please try again."
      );
    }
  } catch {
    setError(
      "Unable to send your message. Please check your connection and try again."
    );
  } finally {
    setSending(false);
  }
};


  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <h2 className="text-center font-display text-5xl font-extrabold text-mauve dark:text-white">
          Let&apos;s <span className="font-script font-normal text-rose">work together</span> 💌
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="space-y-5">
            <p className="text-lg leading-relaxed text-mauve/80 dark:text-petal/80">
              Got a dreamy idea or a brand that needs a little sparkle? Drop me a note, I reply within 2 days!
            </p>

            {[
              {
                e: "📧",
                l: "work.pallavishan@gmail.com",
                href: "https://mail.google.com/mail/?view=cm&fs=1&to=work.pallavishan@gmail.com",
              },
              {
                e: "🎨",
                l: "behance.net/designsbyseo",
                href: "https://www.behance.net/designsbyseo",
              },
              {
                e: "📍",
                l: "India · working worldwide",
              },
            ].map((c) => {
              const content = (
                <>
                  <span className="text-2xl">{c.e}</span>
                  <span className="font-semibold text-mauve dark:text-petal">
                    {c.l}
                  </span>
                </>
              );

              const cardClass =
                "flex items-center gap-4 rounded-2xl border-2 border-petal bg-white/80 px-4 py-3 transition hover:translate-x-1 hover:border-rose dark:border-mauve dark:bg-grape/80 dark:hover:border-bubble";

              return c.href ? (
                <a
                  key={c.l}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {content}
                </a>
              ) : (
                <div key={c.l} className={cardClass}>
                  {content}
                </div>
              );
            })}

            <p className="font-hand text-2xl text-berry dark:text-bubble">
              can&apos;t wait to hear from you ♡
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative rounded-[2rem] border-2 border-rose bg-white/85 p-6 shadow-cute sm:p-8 dark:border-berry dark:bg-grape/85 dark:shadow-cuteDark">
            <span className="absolute -right-3 -top-5 animate-wiggle text-4xl">
              🧸
            </span>

            {sent ? (
              <div className="animate-pop py-12 text-center">
                <div className="text-6xl animate-heartbeat">💖</div>

                <h3 className="mt-4 font-script text-3xl text-berry dark:text-bubble">
                  Thank you{name ? `, ${name}` : ""}!
                </h3>

                <p className="mt-2 text-mauve/80 dark:text-petal/80">
                  Your message has been sent successfully! Pallavi will get back to you soon. ♡
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setError("");
                  }}
                  className="mt-6 rounded-full border-2 border-rose px-6 py-2 font-bold text-berry transition hover:bg-petal dark:border-bubble dark:text-bubble dark:hover:bg-mauve"
                >
                  Send another ✿
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                    className={fieldClass}
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email address"
                    className={fieldClass}
                  />
                </div>

                <select
                  name="type"
                  defaultValue=""
                  required
                  className={fieldClass}
                >
                  <option value="" disabled>
                    What are you dreaming of?
                  </option>
                  <option>Branding & logo</option>
                  <option>Packaging design</option>
                  <option>Illustration</option>
                  <option>Social media design</option>
                  <option>Something else ✨</option>
                </select>

                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className={fieldClass}
                />

                {error && (
                  <p role="alert" className="text-sm font-semibold text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-full border-2 border-berry bg-rose py-3 font-bold text-white shadow-cute transition hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#D6457F] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 dark:border-bubble dark:shadow-cuteDark"
                >
                  {sending ? "Sending..." : "Send with love 💌"}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
