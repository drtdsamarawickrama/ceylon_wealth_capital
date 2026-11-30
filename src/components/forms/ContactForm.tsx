"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { contactFormSchema } from "@/lib/validation";
import { cn } from "@/lib/utils";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const initialFormState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  website: "",
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error" || status === "success") {
      setStatus("idle");
      setServerMessage("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerMessage("");

    const parsed = contactFormSchema.safeParse(formData);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !result.ok) {
        if (result.errors) {
          setFieldErrors(result.errors);
        }
        setStatus("error");
        setServerMessage(
          result.message ||
            "We were unable to send your enquiry at this time. Please try again later."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        result.message ||
          "Thank you. Your enquiry has been delivered to Ceylon Wealth Capital (Pvt) Ltd."
      );
      setFormData(initialFormState);
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while submitting your enquiry. Please check your connection and try again."
      );
    }
  };

  const inputBaseClass =
    "mt-2 w-full border bg-white-pure px-4 py-3 text-sm text-text-dark placeholder:text-text-slate/60 transition-colors focus:border-navy-primary focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-grey-light bg-white-pure p-7 sm:p-10"
    >
      <div className="mb-8 border-b border-grey-light pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-primary">
          Enquiry Form
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium text-navy-primary sm:text-3xl">
          Send Us a Message
        </h2>
        <p className="mt-2 text-sm text-text-slate">
          Please complete all required fields below. We respond to corporate enquiries in due course.
        </p>
      </div>

      {/* Honeypot field for basic anti-spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="fullName"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-navy-primary"
          >
            Full Name <span className="text-gold-primary">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={formData.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
            className={cn(
              inputBaseClass,
              fieldErrors.fullName ? "border-red-600" : "border-grey-light"
            )}
          />
          {fieldErrors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-700">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-navy-primary"
          >
            Email Address <span className="text-gold-primary">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={cn(
              inputBaseClass,
              fieldErrors.email ? "border-red-600" : "border-grey-light"
            )}
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-700">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-navy-primary"
          >
            Phone Number <span className="text-gold-primary">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+94 11 000 0000"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
            className={cn(
              inputBaseClass,
              fieldErrors.phone ? "border-red-600" : "border-grey-light"
            )}
          />
          {fieldErrors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-red-700">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="subject"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-navy-primary"
          >
            Subject <span className="text-gold-primary">*</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            placeholder="Nature of your enquiry"
            value={formData.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
            className={cn(
              inputBaseClass,
              fieldErrors.subject ? "border-red-600" : "border-grey-light"
            )}
          />
          {fieldErrors.subject && (
            <p id="subject-error" className="mt-1.5 text-xs text-red-700">
              {fieldErrors.subject}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-navy-primary"
          >
            Message <span className="text-gold-primary">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="How may we assist you?"
            value={formData.message}
            onChange={(e) => handleChange("message", e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "message-error" : undefined}
            className={cn(
              inputBaseClass,
              "resize-y",
              fieldErrors.message ? "border-red-600" : "border-grey-light"
            )}
          />
          {fieldErrors.message && (
            <p id="message-error" className="mt-1.5 text-xs text-red-700">
              {fieldErrors.message}
            </p>
          )}
        </div>
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      {status === "success" && serverMessage && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="mt-8">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-3 bg-navy-primary px-8 py-4 text-sm font-medium uppercase tracking-[0.16em] text-white-pure transition-colors hover:bg-navy-onyx disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
