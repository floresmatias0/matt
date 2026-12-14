"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { sendContact } from "@/app/actions/contact";
import type { ContactField, ContactState } from "@/lib/contact-schema";

const initial: ContactState = { status: "idle" };

const inputBase =
  "mt-2 block w-full rounded-md border bg-ink-raised px-4 py-3 text-paper placeholder:text-muted/60 transition-colors focus:border-signal focus:outline-none";

export default function ContactForm() {
  const t = useTranslations("contact.form");
  const [state, action, pending] = useActionState(sendContact, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const invalid = (f: ContactField) => state.status === "invalid" && state.fields.includes(f);

  const field = (name: ContactField, type: "text" | "email" | "textarea", autoComplete?: string) => {
    const bad = invalid(name);
    const common = {
      id: name,
      name,
      required: true,
      autoComplete,
      "aria-invalid": bad || undefined,
      "aria-describedby": bad ? `${name}-error` : undefined,
      className: `${inputBase} ${bad ? "border-danger" : "border-line"}`,
    };
    return (
      <div>
        <label htmlFor={name} className="text-sm font-medium">
          {t(name)}
        </label>
        {type === "textarea" ? (
          <textarea {...common} rows={6} minLength={10} maxLength={4000} />
        ) : (
          <input {...common} type={type} maxLength={120} />
        )}
        {bad && (
          <p id={`${name}-error`} className="mt-1.5 text-sm text-danger">
            {t(`errors.${name}`)}
          </p>
        )}
      </div>
    );
  };

  const message =
    state.status === "success"
      ? { text: t("success"), tone: "text-signal-soft" }
      : state.status === "error"
        ? { text: t("error"), tone: "text-danger" }
        : state.status === "rateLimited"
          ? { text: t("rateLimited"), tone: "text-danger" }
          : state.status === "invalid"
            ? { text: t("invalid"), tone: "text-danger" }
            : null;

  return (
    <form
      ref={formRef}
      noValidate
      className="space-y-5"
      onSubmit={(e) => {
        // Envío manual: así React no vacía el formulario cuando hay errores
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "text", "name")}
        {field("email", "email", "email")}
      </div>
      {field("subject", "text", "off")}
      {field("message", "textarea")}

      {/* Honeypot anti-spam, oculto para personas */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" aria-live="polite" className={`text-sm ${message?.tone ?? ""}`}>
          {message?.text}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-md bg-signal px-6 py-3 font-medium text-ink transition-colors hover:bg-signal-soft disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? t("sending") : t("send")}
        </button>
      </div>
    </form>
  );
}
