"use client";

import { ArrowUpRight, Check, CircleCheck, Copy, Mail, X } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { site } from "@/lib/seo";
import { pillBtn } from "./ui";

const serviceOptions = [
  "Microfinance or lending system",
  "CRM or business system",
  "AI workflow or integration",
  "Hospital or hotel system",
  "Payments & integrations",
  "Web platform or online shop",
  "Infrastructure & support",
  "Not sure yet",
];
const timelineOptions = ["As soon as possible", "Within 1 month", "Within 3 months", "More than 3 months", "Exploring options"];

/** The back office's address for new inquiries. Without it, visitors send the prepared text by email themselves. */
const endpoint = process.env.NEXT_PUBLIC_INQUIRY_URL || "https://hq.sonnaralabs.com/api/inquiry";

const field =
  "w-full rounded-2xl border border-transparent bg-panel px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/15";
const labelCls =
  "flex flex-col gap-2 text-[13px] text-ink [&.is-invalid]:text-red-500 [&.is-invalid>*]:border-red-500";

export default function InquiryForm() {
  const [status, setStatus] = useState("");
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const [failed, setFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);
  /** Stays the same until a message arrives, so sending it again never creates a second inquiry. */
  const messageId = useRef("");

  useEffect(() => {
    if (sentTo) thanksRef.current?.focus();
  }, [sentTo]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    const invalid = Array.from(form.querySelectorAll<HTMLInputElement>("[required]")).filter((f) => !f.checkValidity());
    if (invalid.length) {
      invalid.forEach((f) => f.closest("label")?.classList.add("is-invalid"));
      invalid[0].focus();
      setStatus("Please complete the highlighted fields.");
      return;
    }
    const d = new FormData(form);
    setSummary(
      [
        "Sonnara Labs project inquiry",
        "",
        `Name: ${d.get("name")}`,
        `Organization: ${d.get("organization") || "—"}`,
        `Email: ${d.get("email")}`,
        `Telephone: ${d.get("phone") || "—"}`,
        `Service: ${d.get("service")}`,
        `Timeline: ${d.get("timeline") || "—"}`,
        "",
        "Project:",
        `${d.get("message")}`,
      ].join("\n")
    );
    setStatus("");
    setCopied(false);
    setFailed(false);
    if (endpoint) {
      setSending(true);
      messageId.current ||= Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ...Object.fromEntries(d), id: messageId.current }),
          signal: AbortSignal.timeout(15000),
        });
        if (!res.ok) throw new Error(String(res.status));
        messageId.current = "";
        setSentTo(String(d.get("email")));
        return;
      } catch {
        setFailed(true); // the visitor can still send the prepared text by email
      } finally {
        setSending(false);
      }
    }
    dialogRef.current?.showModal();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (sentTo)
    return (
      <div className="flex flex-col items-start gap-4 rounded-3xl bg-card p-7 sm:p-10">
        <CircleCheck aria-hidden="true" className="size-10 text-accent" strokeWidth={1.5} />
        <h2 ref={thanksRef} tabIndex={-1} className="text-3xl tracking-tight text-ink outline-none">
          Thank you. We have your message.
        </h2>
        <p className="text-muted">
          A real person will read it and reply to {sentTo} within 1 working day. If you want to add something, write to{" "}
          <a className="text-ink underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
        <button className={pillBtn} type="button" onClick={() => setSentTo("")}>
          Send another message
        </button>
      </div>
    );

  return (
    <>
      <form noValidate onSubmit={onSubmit} className="reveal flex flex-col gap-4 rounded-3xl bg-card p-5 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelCls}>
            Full name
            <input className={field} name="name" type="text" autoComplete="name" required />
          </label>
          <label className={labelCls}>
            Organization
            <input className={field} name="organization" type="text" autoComplete="organization" />
          </label>
          <label className={labelCls}>
            Email
            <input className={field} name="email" type="email" autoComplete="email" required />
          </label>
          <label className={labelCls}>
            Telephone
            <input className={field} name="phone" type="tel" autoComplete="tel" />
          </label>
          <label className={labelCls}>
            Service of interest
            <select className={field} name="service" required defaultValue="">
              <option value="">Select a service</option>
              {serviceOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className={labelCls}>
            Anticipated timeline
            <select className={field} name="timeline" defaultValue="">
              <option value="">Select a timeline</option>
              {timelineOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        </div>
        <label className={labelCls}>
          Tell us about the project
          <textarea
            className={`${field} resize-y`}
            name="message"
            rows={4}
            required
            placeholder="What your business does, what you need, who will use it and any important dates"
          />
        </label>
        {/* Hidden from people. Robots fill it in, and the back office ignores those messages. */}
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        {endpoint && <p className="text-[13px] text-muted">We use these details only to reply to you and plan your project.</p>}
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-red-500" role="status" aria-live="polite">
            {status}
          </p>
          <button className={pillBtn} type="submit" disabled={sending}>
            {sending ? "Sending…" : endpoint ? "Send inquiry" : "Prepare inquiry"}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </form>

      <dialog
        ref={dialogRef}
        aria-labelledby="dialog-title"
        className="m-auto w-[min(560px,92vw)] rounded-[28px] bg-panel p-8 text-ink shadow-2xl"
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-card"
        >
          <X aria-hidden="true" className="size-[18px]" />
        </button>
        <p className="mb-3 text-[13px] text-muted">Inquiry prepared</p>
        <h2 id="dialog-title" className="mb-3 text-3xl tracking-tight">
          Your brief is ready.
        </h2>
        <p className="mb-4 text-sm text-muted">{failed ? "We couldn't confirm that your message reached us." : "Nothing has been sent yet."} Open it in your email app and press send, or copy it and email it to {site.email}.</p>
        <textarea value={summary} rows={10} readOnly aria-label="Prepared inquiry summary" className={`${field} mb-5 bg-card text-sm`} />
        <div className="flex flex-wrap gap-3">
          <a
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-panel transition-colors hover:bg-accent hover:text-[#050608]"
            href={`mailto:${site.email}?subject=${encodeURIComponent("Project inquiry")}&body=${encodeURIComponent(summary.replace(/\r?\n/g, "\r\n"))}`}
          >
            <Mail aria-hidden="true" className="size-4" />
            Open in email
          </a>
          <button className={pillBtn} type="button" onClick={copy}>
            {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
            {copied ? "Copied" : "Copy inquiry"}
          </button>
        </div>
      </dialog>
    </>
  );
}
