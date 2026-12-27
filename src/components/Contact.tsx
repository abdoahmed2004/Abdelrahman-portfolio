"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

/**
 * Real contact form — no fake "message sent" behaviour:
 * - If NEXT_PUBLIC_FORMSPREE_ENDPOINT is set, the form POSTs to Formspree.
 * - Otherwise it composes a pre-filled email and opens the visitor's
 *   email app (mailto:), clearly labelled as such.
 */
const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const update = (field: keyof FormState) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (form.subject.trim().length < 3) next.subject = "Please add a subject.";
    if (form.message.trim().length < 10)
      next.message = "Please write a message of at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    if (formspreeEndpoint) {
      setStatus("sending");
      try {
        const response = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            subject: form.subject,
            message: form.message,
          }),
        });
        if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
        setStatus("sent");
        setForm(initialState);
      } catch {
        setStatus("error");
      }
      return;
    }

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      "",
      form.message,
    ].join("\n");
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setStatus("sent");
  };

  const inputClasses = (hasError: boolean) =>
    `w-full rounded-xl border bg-panel-2 px-4 py-3 text-sm text-frost placeholder:text-mist/60 transition-colors focus:border-accent/60 focus:outline-none ${
      hasError ? "border-red-400/70" : "border-line"
    }`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div id="contact-heading">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something Complete"
            description="Have a product idea, an app to maintain, or a system to integrate? Send a message and I will reply by email."
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-accent/40"
              >
                <span className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-accent">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-mist">
                    Email
                  </span>
                  <span className="block font-medium text-frost">{profile.email}</span>
                </span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-accent/40"
              >
                <span className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-accent">
                  <GithubIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-mist">
                    GitHub
                  </span>
                  <span className="block font-medium text-frost">github.com/abdoahmed2004</span>
                </span>
              </a>

              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-accent/40"
                >
                  <span className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-accent">
                    <LinkedinIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-mist">
                      LinkedIn
                    </span>
                    <span className="block font-medium text-frost">Connect with me</span>
                  </span>
                </a>
              ) : null}

              <div className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-5">
                <span className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-accent">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-mist">
                    Location
                  </span>
                  <span className="block font-medium text-frost">{profile.location}</span>
                </span>
              </div>

              <p className="px-1 pt-2 text-sm leading-relaxed text-mist">
                Available for freelance projects, remote collaboration and software engineering
                opportunities.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
              className="rounded-3xl border border-line bg-panel p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-frost">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Smith"
                    value={form.name}
                    onChange={update("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={inputClasses(Boolean(errors.name))}
                  />
                  {errors.name ? (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-300">
                      {errors.name}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-frost">
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={update("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={inputClasses(Boolean(errors.email))}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-300">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-frost">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Mobile app for my startup"
                  value={form.subject}
                  onChange={update("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className={inputClasses(Boolean(errors.subject))}
                />
                {errors.subject ? (
                  <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-red-300">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-frost">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Tell me about your project, timeline and what success looks like…"
                  value={form.message}
                  onChange={update("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`${inputClasses(Boolean(errors.message))} resize-y`}
                />
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-300">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-3.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "sending"
                  ? "Sending…"
                  : formspreeEndpoint
                    ? "Send Message"
                    : "Send via Email App"}
              </button>
              <p className="mt-3 text-xs leading-relaxed text-mist">
                {formspreeEndpoint
                  ? "Your message is sent securely through Formspree."
                  : "This opens your email app with the message pre-filled — just press send there. Nothing is stored on this website."}
              </p>

              {status === "sent" ? (
                <p role="status" className="mt-4 flex items-start gap-2 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-frost">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {formspreeEndpoint
                    ? "Thank you — your message has been sent. I will reply by email."
                    : "Your email app should now be open with the message ready to send. If it did not open, email me directly at " +
                      profile.email +
                      "."}
                </p>
              ) : null}
              {status === "error" ? (
                <p role="alert" className="mt-4 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                  Something went wrong sending the message. Please email me directly at{" "}
                  {profile.email}.
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
