import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  destination: z.string().optional(),
  travellers: z.string().optional(),
  message: z.string().min(10, "Tell us a little about your trip"),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
