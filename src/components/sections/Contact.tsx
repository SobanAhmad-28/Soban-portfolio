"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { personalInfo } from "@/data/personal";
import SectionWrapper from "@/components/layout/SectionWrapper";
import {
  Copy,
  Check,
  Send,
  ExternalLink,
  Mail,
  Loader2,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

const inputClass =
  "w-full min-h-[48px] rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-[15px] text-on-surface font-sans placeholder:text-on-surface-variant transition-[border-color] focus:border-primary focus:outline-none focus:ring-0";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "fallback">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    body: "",
  });

  const hasEmail = personalInfo.email && personalInfo.email !== "your.email@example.com";
  const hasGithub = !!personalInfo.githubUrl;
  const hasLinkedin = !!personalInfo.linkedinUrl;

  const handleCopyEmail = () => {
    if (personalInfo.email) {
      navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyFormattedMessage = () => {
    const text = `From: ${formData.name} (${formData.email})\nTo: ${personalInfo.email}\nSubject: Portfolio Inquiry from ${formData.name}\n\n${formData.body}`;
    navigator.clipboard.writeText(text);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value.trim() || "";
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value.trim() || "";
    const body = (form.elements.namedItem("body") as HTMLTextAreaElement)?.value.trim() || "";

    const payload = { name, email, body };
    setFormData(payload);

    if (!name || !email || !body) return;

    const accessKey = personalInfo.web3FormsAccessKey?.trim();

    // If no personal Web3Forms access key is configured, do not submit to the API.
    // Instead, provide a clear Gmail compose and direct-email fallback.
    if (!accessKey) {
      // No direct-send key configured: open Gmail compose with the message pre-filled.
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        personalInfo.email
      )}&su=${encodeURIComponent(
        `Inquiry from ${name}`
      )}&body=${encodeURIComponent(
        `Hi ${personalInfo.firstName},\n\n${body}\n\nBest regards,\n${name} (${email})`
      )}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
      setStatus("fallback");
      setErrorMessage(
        "Gmail compose has opened with your message pre-filled — press Send there. You can also use your mail app or copy the note below."
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message: body,
          subject: `Portfolio Inquiry from ${name}`,
          from_name: `${personalInfo.firstName} ${personalInfo.lastName} Portfolio`,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
      } else {
        setErrorMessage(result.message || "Failed to deliver directly. Use instant Gmail compose below.");
        setStatus("fallback");
      }
    } catch {
      setErrorMessage("Network issue occurred. You can still email directly via Gmail.");
      setStatus("fallback");
    }
  };

  const formattedBody = formData.body
    ? `Hi ${personalInfo.firstName},\n\n${formData.body}\n\nBest regards,\n${formData.name} (${formData.email})`
    : `Hi ${personalInfo.firstName},\n\nI came across your portfolio and would like to discuss...`;

  const gmailComposeUrl = personalInfo.email
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        personalInfo.email
      )}&su=${encodeURIComponent(
        formData.name ? `Inquiry from ${formData.name}` : `Portfolio Inquiry — ${personalInfo.firstName} ${personalInfo.lastName}`
      )}&body=${encodeURIComponent(formattedBody)}`
    : "";

  const mailtoUrl = personalInfo.email
    ? `mailto:${encodeURIComponent(personalInfo.email)}?subject=${encodeURIComponent(
        formData.name ? `Inquiry from ${formData.name}` : `Portfolio Inquiry — ${personalInfo.firstName} ${personalInfo.lastName}`
      )}&body=${encodeURIComponent(formattedBody)}`
    : "";

  return (
    <SectionWrapper id="contact" className="pb-24">
      <div className="mb-10">
        <p className="mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
          07 — Contact
        </p>
        <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-surface sm:text-5xl">
          One mail is <span className="font-serif-accent font-normal">enough</span>.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          {personalInfo.showAvailabilityBadge && (
            <p className="text-sm text-primary mb-5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2 align-middle" />
              Available for internships &amp; entry AI/DS roles
            </p>
          )}

          <h3 className="font-display text-2xl sm:text-3xl text-on-surface font-bold leading-snug mb-3">
            Let&apos;s discuss internships, data analysis &amp; applied AI projects.
          </h3>

          <p className="text-sm text-on-surface-variant leading-relaxed mb-8">
            Internship, project, or just ML talk — mail me. I reply myself, usually the same day.
          </p>

          {hasEmail && (
            <div className="py-3 border-t border-outline-variant/30 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span className="font-mono text-xs text-on-surface truncate font-medium">
                  {personalInfo.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] hover:text-primary text-on-surface text-xs transition-[color,transform] duration-[160ms] active:scale-95 shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-primary" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          )}

          <div className="divide-y divide-outline-variant/30 border-t border-outline-variant/30">
            {hasLinkedin && (
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between py-3 text-sm text-on-surface hover:text-primary transition-colors group"
              >
                <span className="flex items-center gap-2.5">
                  <LinkedinIcon className="h-4 w-4 text-on-surface-variant group-hover:text-primary transition-colors" />
                  <span>Connect on LinkedIn</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-on-surface-variant group-hover:text-primary" />
              </a>
            )}

            {hasGithub && (
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between py-3 text-sm text-on-surface hover:text-primary transition-colors group"
              >
                <span className="flex items-center gap-2.5">
                  <GithubIcon className="h-4 w-4 text-on-surface-variant group-hover:text-primary transition-colors" />
                  <span>Browse GitHub work</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-on-surface-variant group-hover:text-primary" />
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-on-surface-variant mb-6">
            Direct inquiry form
          </p>

          <AnimatePresence mode="wait">
            {status === "success" ? (
            <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }} className="border-l-2 border-primary pl-5 py-2 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <CheckCircle2 className="w-5 h-5" />
                <h5 className="font-semibold text-on-surface text-base">
                  Inquiry dispatched successfully!
                </h5>
              </div>
              <p className="text-sm text-on-surface-variant">
                Thank you for reaching out. Your note has been delivered to
                Soban Ahmad&apos;s inbox.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-accent-hover text-surface rounded-lg text-xs font-medium transition-[background-color,transform] duration-[160ms] active:scale-[0.98]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Send another message</span>
              </button>
            </motion.div>
          ) : status === "fallback" ? (
            <motion.div key="fallback" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }} className="border-l-2 border-primary pl-5 py-2 space-y-4">
              <div>
                <h5 className="font-semibold text-on-surface text-sm">
                  Direct email dispatch
                </h5>
                <p className="text-sm text-on-surface-variant mt-1">
                  {errorMessage || "Choose your preferred email client below with your message pre-filled."}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {gmailComposeUrl && (
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] bg-primary hover:bg-accent-hover text-surface rounded-lg text-xs font-medium transition-[background-color,transform] duration-[160ms] active:scale-[0.98]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open in Gmail</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                )}

                {mailtoUrl && (
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] border border-outline-variant/60 text-on-surface rounded-lg text-xs transition-[border-color,transform] duration-[160ms] active:scale-[0.98] hover:border-primary"
                  >
                    <Mail className="w-3.5 h-3.5 text-primary" />
                    <span>Open mail app</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopyFormattedMessage}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] border border-outline-variant/60 text-on-surface rounded-lg text-xs transition-[border-color,transform] duration-[160ms] active:scale-[0.98] hover:border-primary"
                >
                  {copiedMessage ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedMessage ? "Copied!" : "Copy full note"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="inline-flex items-center gap-1 px-3 py-2 min-h-[44px] text-on-surface-variant hover:text-on-surface text-xs transition-transform duration-[160ms] active:scale-95"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Edit note</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-on-surface-variant">
                    Your name <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    autoComplete="name"
                    defaultValue={formData.name}
                    placeholder="Alex Kumar"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-on-surface-variant">
                    Your email <span className="text-primary">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    autoComplete="email"
                    defaultValue={formData.email}
                    placeholder="alex@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-body" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-on-surface-variant">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="contact-body"
                  name="body"
                  required
                  rows={4}
                  defaultValue={formData.body}
                  placeholder="Share details about the role, internship project, or collaboration..."
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
                <span className="text-xs text-on-surface-variant">
                  Direct message to inbox
                </span>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-on-surface px-7 py-3 min-h-[48px] text-sm font-semibold text-surface transition-[background-color,color,transform] hover:bg-primary hover:text-white active:scale-[0.98] disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-14 border-t border-outline-variant/40">
        <p className="font-mono text-xs tracking-[0.2em] text-on-surface-variant mt-8 mb-2">COMMON QUESTIONS</p>
        {[
          ["Are you available for an ML internship?", "Yes. I completed my SaiKet Systems internship in December 2026 and I am looking for my next ML internship."],
          ["Remote or on-site?", "Remote and hybrid work well. On-site in India is possible for a genuinely good role, decided case by case."],
          ["How fast do you reply?", "I reply myself, usually the same day. Mail is the fastest way to reach me."],
        ].map(([q, a]) => (
          <details key={q} className="border-b border-outline-variant/40 py-4 group">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base font-medium text-on-surface">
              {q}
              <span className="text-primary text-xl leading-none group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
            </summary>
            <p className="mt-2 text-sm text-on-surface-variant leading-relaxed max-w-[62ch]">{a}</p>
          </details>
        ))}
      </div>
    </SectionWrapper>
  );
}
