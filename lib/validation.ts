import { z } from "zod";
import { LEAD_FORM_OPTIONS } from "@/data/site";

export const indianMobileRegex = /^[6-9]\d{9}$/;

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const leadPayloadSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters).")
      .max(100, "Name is too long."),
    mobile: z
      .string()
      .trim()
      .transform(normalizeIndianMobile)
      .refine((val) => indianMobileRegex.test(val), {
        message: "Enter a valid 10-digit Indian mobile number.",
      }),
    sameNumberOnWhatsApp: z.boolean().optional().default(true),
    interestedLocation: z
      .enum(LEAD_FORM_OPTIONS.locations)
      .optional()
      .default("Other / Not sure"),
    budget: z
      .union([z.enum(LEAD_FORM_OPTIONS.budgets), z.literal("")])
      .optional()
      .default(""),
    plotSize: z
      .union([z.enum(LEAD_FORM_OPTIONS.plotSizes), z.literal("")])
      .optional()
      .default(""),
    buyingTimeline: z
      .union([z.enum(LEAD_FORM_OPTIONS.timelines), z.literal("")])
      .optional()
      .default(""),
    consent: z.literal(true, {
      errorMap: () => ({
        message: "Please confirm you agree to be contacted about this enquiry.",
      }),
    }),
    consentTextVersion: z.string().trim().max(40).optional().default("v1-2026-12"),
    // UTM & attribution fields
    utmSource: z.string().trim().max(120).optional().default(""),
    utmMedium: z.string().trim().max(120).optional().default(""),
    utmCampaign: z.string().trim().max(160).optional().default(""),
    utmContent: z.string().trim().max(160).optional().default(""),
    utmTerm: z.string().trim().max(160).optional().default(""),
    landingPage: z.string().trim().max(300).optional().default(""),
    referrer: z.string().trim().max(300).optional().default(""),
    // Server-signed math verification challenge
    challengeToken: z
      .string()
      .trim()
      .min(1, "Verification code missing. Please refresh and try again.")
      .max(600),
    challengeAnswer: z
      .string()
      .trim()
      .min(1, "Please enter the verification answer.")
      .max(6),
    // Honeypot field — must stay empty for real users
    website: z.string().max(200).optional().default(""),
  })
  .strict();

export type LeadPayload = z.infer<typeof leadPayloadSchema>;
