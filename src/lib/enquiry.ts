import { z } from "zod";

export const enquiryTypes = [
  "Residential Solar",
  "Commercial Solar",
  "Industrial Solar",
  "Inverter and Backup Systems",
  "Solar Street Lighting",
  "Borehole Solutions",
  "UPS Systems",
  "Electrical Installations",
  "Consultancy",
  "Other",
] as const;

export const contactMethods = ["Phone call", "WhatsApp", "Email"] as const;

const nigerianOrInternationalPhone = /^\+?[0-9][0-9\s\-()]{6,18}[0-9]$/;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120, "Please shorten your name."),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .regex(nigerianOrInternationalPhone, "Please enter a valid phone number, e.g. 0803 000 0000."),
  organisation: z.string().trim().max(160, "Please shorten the organisation name.").optional().default(""),
  enquiryType: z.enum(enquiryTypes, { message: "Please choose the type of enquiry." }),
  location: z.string().trim().min(2, "Please tell us where the project is.").max(160),
  message: z
    .string()
    .trim()
    .min(20, "Please describe your requirements in a little more detail (20 characters or more).")
    .max(4000, "Please keep the description under 4,000 characters."),
  contactMethod: z.enum(contactMethods, { message: "Please choose how we should contact you." }),
  /** Honeypot: must stay empty. */
  company_website: z.string().max(0).optional().default(""),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;

export type EnquiryResponse =
  | { ok: true; delivery: "email" | "development-log" }
  | { ok: false; error: string; fieldErrors?: Partial<Record<EnquiryField, string>> };
