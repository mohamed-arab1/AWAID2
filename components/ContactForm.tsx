"use client";

import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/lib/site";

type ContactFormProps = {
  intent?: "contact" | "request";
};

export function ContactForm({ intent = "contact" }: ContactFormProps) {
  const t = useTranslations("common");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject =
      (data.get("subject") as string) ||
      (intent === "request" ? "Service request" : "Contact");
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone")}`,
      `Company: ${data.get("company")}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");

    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <p
        className="rounded-xl border border-brand/30 bg-brand/5 px-5 py-6 text-sm text-ink-soft"
        role="status"
      >
        {t("success")}
      </p>
    );
  }

  const field =
    "w-full rounded-lg border border-line bg-paper px-4 py-3 text-sm outline-none transition focus:border-brand";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">{t("name")}</span>
          <input name="name" required className={field} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">{t("email")}</span>
          <input name="email" type="email" required className={field} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">{t("phone")}</span>
          <input name="phone" type="tel" className={field} dir="ltr" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">{t("company")}</span>
          <input name="company" className={field} />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">{t("subject")}</span>
        <input name="subject" className={field} />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium">{t("message")}</span>
        <textarea name="message" required rows={5} className={field} />
      </label>
      <button
        type="submit"
        className="inline-flex rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
      >
        {t("send")}
      </button>
    </form>
  );
}
