import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  service?: string;
  budget?: string;
  message?: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(value: unknown, maxLen = 1000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    const name = sanitize(body.name, 120);
    const phone = sanitize(body.phone, 40);
    const email = sanitize(body.email, 160);
    const location = sanitize(body.location, 100);
    const service = sanitize(body.service, 100);
    const budget = sanitize(body.budget, 60);
    const message = sanitize(body.message, 2000);

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!phone || phone.replace(/\D/g, "").length < 8) {
      return NextResponse.json(
        { error: "Please enter a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Please share a few details about your project (at least 10 characters)." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipient =
      process.env.CONTACT_RECIPIENT_EMAIL || "info@spaceinteriors.in";

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"SPACE INTERIORS Website" <${smtpUser}>`,
        to: recipient,
        replyTo: email,
        subject: `New Project Enquiry: ${service} in ${location} — ${name}`,
        text: [
          `New Website Enquiry — SPACE INTERIORS PRIVATE LIMITED`,
          `--------------------------------------------------`,
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          `Location: ${location}`,
          `Service: ${service}`,
          `Budget: ${budget || "Not specified"}`,
          ``,
          `Project Details:`,
          message,
        ].join("\n"),
      });
    } else {
      console.info("[SPACE INTERIORS Enquiry Logged]", {
        name,
        phone,
        email,
        location,
        service,
        budget,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for contacting SPACE INTERIORS PRIVATE LIMITED. Our senior design consultant will call you within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { error: "Unable to process your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
