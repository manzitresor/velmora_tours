"use server";

import { isEmailConfigured, sendInquiryEmail } from "./email";
import { inquirySchema, type InquiryInput } from "./schema";

export type InquiryResult = { ok: true } | { ok: false; error: string };

export async function sendInquiry(input: InquiryInput): Promise<InquiryResult> {
  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the form and try again." };

  // Honeypot filled: pretend success so bots learn nothing.
  if (parsed.data.website) return { ok: true };

  if (!isEmailConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[inquiry] email not configured; inquiry logged only:", parsed.data);
      return { ok: true };
    }
    console.error("[inquiry] RESEND_API_KEY / INQUIRY_TO_EMAIL / INQUIRY_FROM_EMAIL are not set");
    return { ok: false, error: "We could not send your message. Please email or call us instead." };
  }

  try {
    await sendInquiryEmail(parsed.data);
    return { ok: true };
  } catch (err) {
    console.error("[inquiry] send failed", err);
    return { ok: false, error: "We could not send your message. Please email or call us instead." };
  }
}
