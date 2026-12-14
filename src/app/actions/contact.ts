"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { contactSchema, type ContactField, type ContactState } from "@/lib/contact-schema";

// Límite simple por IP: 3 mensajes cada 10 minutos.
// En serverless la memoria no se comparte entre instancias, pero frena el abuso básico.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: un humano nunca completa este campo oculto
  if (formData.get("company")) return { status: "success" };

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((i) => i.path[0] as ContactField))];
    return { status: "invalid", fields };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) return { status: "rateLimited" };

  const user = process.env.GMAIL_EMAIL_ADDRESS;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL || user;

  if (!user || !pass || !to) {
    console.error("[contact] Faltan GMAIL_EMAIL_ADDRESS / GMAIL_APP_PASSWORD en las variables de entorno");
    return { status: "error" };
  }

  const { name, email, subject, message } = parsed.data;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Portfolio" <${user}>`,
      to,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: `De: ${name} <${email}>\n\n${message}`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:560px;color:#0f1d2e">
          <p style="color:#5b6b7d;margin:0 0 4px">Nuevo mensaje desde el portfolio</p>
          <h2 style="margin:0 0 16px">${escapeHtml(subject)}</h2>
          <p style="margin:0 0 16px"><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p>
          <p style="white-space:pre-wrap;line-height:1.5;margin:0">${escapeHtml(message)}</p>
          <p style="color:#5b6b7d;margin:24px 0 0;font-size:13px">Respondé este mail para contestarle directamente.</p>
        </div>`,
    });

    return { status: "success" };
  } catch (err) {
    console.error("[contact] Error al enviar el mail", err);
    return { status: "error" };
  }
}
