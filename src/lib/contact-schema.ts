import { z } from "zod";
import { copy } from "@/content/copy";

/** Shared by the form (client) and /api/contact (server). */
export const inquiryTypes = copy.contact.inquiryTypes;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100, "Keep your name under 100 characters."),
  email: z.string().trim().pipe(z.email("Enter a valid email address, like name@company.com.")),
  phone: z
    .string()
    .trim()
    .max(24, "Phone numbers can be up to 24 characters.")
    .refine((v) => v === "" || /^\+?[\d\s()-]{7,24}$/.test(v), "Use digits, spaces and an optional + country code.")
    .optional()
    .or(z.literal("")),
  company: z.string().trim().max(120, "Keep this under 120 characters.").optional().or(z.literal("")),
  inquiryType: z.enum(inquiryTypes, { error: "Choose what your inquiry is about." }),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more — at least 20 characters.")
    .max(4000, "Messages can be up to 4,000 characters."),
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export type ContactResponse =
  | { ok: true }
  | { ok: false; code: "not_configured" | "invalid" | "rate_limited" | "delivery_failed"; fields?: Record<string, string> };
