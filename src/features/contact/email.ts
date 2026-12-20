import "server-only";
import { env } from "@/env";
import { site } from "@/lib/site";
import type { InquiryInput } from "./schema";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function isEmailConfigured() {
  return Boolean(env.RESEND_API_KEY && env.INQUIRY_TO_EMAIL && env.INQUIRY_FROM_EMAIL);
}

export async function sendInquiryEmail(data: InquiryInput): Promise<void> {
  const rows: [string, string | undefined][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Destination", data.destination || "Not sure yet"],
    ["Travellers", data.travellers],
    ["Trip", data.message],
  ];

  const html = `<h2>New inquiry — ${escapeHtml(site.name)}</h2>${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<p><strong>${k}:</strong><br>${escapeHtml(v!).replace(/\n/g, "<br>")}</p>`)
    .join("")}`;
  const text = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.INQUIRY_FROM_EMAIL,
      to: [env.INQUIRY_TO_EMAIL],
      reply_to: data.email,
      subject: `New inquiry from ${data.name}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  }
}
