"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ContactFormProps {
  dict: Dictionary["contact"]["form"];
  whatsappNumber: string;
}

export function ContactForm({ dict, whatsappNumber }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelType, setTravelType] = useState(dict.travelTypes.soloFemale);
  const [travelDate, setTravelDate] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg(dict.errorRequired);
      setStatus("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(dict.errorEmail);
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          travelType,
          travelDate: travelDate.trim(),
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error("Server error");
      }

      setStatus("success");
    } catch {
      setErrorMsg(dict.errorServer);
      setStatus("error");
    }
  };

  const summaryWaHref = buildWhatsAppUrl(
    whatsappNumber,
    `Hola Origen Travel, soy ${name || "un viajero"}. Tipo de viaje: ${travelType}${
      travelDate ? ` (${travelDate})` : ""
    }. ${message}`
  );

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-brand-sand/40 bg-white/75 p-8 text-center shadow-xs">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-forest text-brand-sand">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-serif text-3xl text-brand-forest">
          {dict.successTitle}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-forest/80">
          {dict.successDescription}
        </p>
        <a
          href={summaryWaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-brand-sand px-6 py-3.5 text-sm font-semibold text-brand-canvas transition hover:bg-brand-forest"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{dict.openWhatsappSummary}</span>
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-brand-sand/35 bg-white/70 p-7 shadow-xs md:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-forest/80"
          >
            {dict.name} *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={dict.namePlaceholder}
            className="mt-2 w-full rounded-xl border border-brand-sand/40 bg-brand-canvas px-4 py-3 text-sm text-brand-forest focus:border-brand-forest focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-forest/80"
          >
            {dict.email} *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={dict.emailPlaceholder}
            className="mt-2 w-full rounded-xl border border-brand-sand/40 bg-brand-canvas px-4 py-3 text-sm text-brand-forest focus:border-brand-forest focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-forest/80"
          >
            {dict.phone}
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={dict.phonePlaceholder}
            className="mt-2 w-full rounded-xl border border-brand-sand/40 bg-brand-canvas px-4 py-3 text-sm text-brand-forest focus:border-brand-forest focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-date"
            className="block text-xs font-semibold uppercase tracking-wider text-brand-forest/80"
          >
            {dict.travelDate}
          </label>
          <input
            id="contact-date"
            type="text"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            placeholder="Ej: Julio 2027"
            className="mt-2 w-full rounded-xl border border-brand-sand/40 bg-brand-canvas px-4 py-3 text-sm text-brand-forest focus:border-brand-forest focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-type"
          className="block text-xs font-semibold uppercase tracking-wider text-brand-forest/80"
        >
          {dict.travelType}
        </label>
        <select
          id="contact-type"
          value={travelType}
          onChange={(e) => setTravelType(e.target.value)}
          className="mt-2 w-full rounded-xl border border-brand-sand/40 bg-brand-canvas px-4 py-3 text-sm text-brand-forest focus:border-brand-forest focus:outline-none"
        >
          <option value={dict.travelTypes.soloFemale}>
            {dict.travelTypes.soloFemale}
          </option>
          <option value={dict.travelTypes.wellnessGroup}>
            {dict.travelTypes.wellnessGroup}
          </option>
          <option value={dict.travelTypes.tailorMade}>
            {dict.travelTypes.tailorMade}
          </option>
          <option value={dict.travelTypes.other}>
            {dict.travelTypes.other}
          </option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-brand-forest/80"
        >
          {dict.message} *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={dict.messagePlaceholder}
          className="mt-2 w-full rounded-xl border border-brand-sand/40 bg-brand-canvas px-4 py-3 text-sm text-brand-forest focus:border-brand-forest focus:outline-none"
        />
      </div>

      {status === "error" && errorMsg && (
        <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-forest px-6 py-3.5 text-sm font-semibold text-brand-canvas transition hover:bg-brand-sand disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>{status === "sending" ? dict.sending : dict.submit}</span>
      </button>
    </form>
  );
}
