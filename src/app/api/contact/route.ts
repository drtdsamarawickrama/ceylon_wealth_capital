import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !errors[key]) {
          errors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the submitted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const { fullName, email, phone, subject, message, website } = parsed.data;

    // Honeypot check
    if (website && website.length > 0) {
      return NextResponse.json(
        { ok: false, message: "Unable to process submission." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

    if (!resendApiKey || !toEmail || !fromEmail) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Email delivery is not yet configured on the server (RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL are required). Please configure these environment variables before accepting live submissions.",
        },
        { status: 503 }
      );
    }

    const textBody = [
      "New Corporate Enquiry — Ceylon Wealth Capital (Pvt) Ltd.",
      "",
      `Full Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Website Enquiry] ${subject}`,
        text: textBody,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "The email service rejected the delivery request. Please verify the configured sender and API credentials.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Your enquiry has been sent to Ceylon Wealth Capital (Pvt) Ltd.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "An unexpected server error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
