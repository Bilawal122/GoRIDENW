import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().min(2, "Please enter your full name").max(80),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[+\d\s()-]+$/i, "Phone number contains invalid characters"),
  email: z.string().email("Please enter a valid email"),
  council: z.string().max(80).optional().or(z.literal("")),
  car: z.string().max(40).optional().or(z.literal("")),
  startDate: z.string().max(40).optional().or(z.literal("")),
  message: z.string().max(1500).optional().or(z.literal("")),
  // Honeypot — must remain empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export type EnquiryResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<keyof EnquiryInput, string>> };
