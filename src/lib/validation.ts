import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number.")
    .max(30, "Phone number must be 30 characters or fewer.")
    .regex(
      /^[+\d\s().-]+$/,
      "Phone number may only contain digits, spaces, +, -, and parentheses."
    ),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject (at least 3 characters).")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a message (at least 10 characters).")
    .max(4000, "Message must be 4000 characters or fewer."),
  // Honeypot field — must remain empty
  website: z.string().max(0, "Invalid submission.").optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
