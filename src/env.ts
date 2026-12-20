import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    // Inquiry email delivery via Resend (https://resend.com). All optional in development.
    RESEND_API_KEY: z.string().min(1).optional(),
    INQUIRY_TO_EMAIL: z.email().optional(),
    INQUIRY_FROM_EMAIL: z.string().min(3).optional(),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  },
  runtimeEnv: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    INQUIRY_TO_EMAIL: process.env.INQUIRY_TO_EMAIL,
    INQUIRY_FROM_EMAIL: process.env.INQUIRY_FROM_EMAIL,
  },
  emptyStringAsUndefined: true,
});
