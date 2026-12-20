import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.email("Please enter a valid email").max(200),
  destination: z.string().max(60).optional(),
  travellers: z.string().max(100).optional(),
  message: z.string().trim().min(10, "Tell us a little about your trip").max(4000),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(200).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
