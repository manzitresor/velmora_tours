"use server";

import { inquirySchema, type InquiryInput } from "./schema";

export async function sendInquiry(input: InquiryInput): Promise<{ ok: boolean; error?: string }> {
  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form and try again." };
  // TODO: send via your email provider (Resend, Postmark…) or push to a CRM.
  console.info("New inquiry received", { email: parsed.data.email });
  return { ok: true };
}
