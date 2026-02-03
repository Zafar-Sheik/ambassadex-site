import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  email?: string;
  organization?: string;
  phone?: string;
  subject?: string;
  message?: string;
  userType?: "employer" | "jobseeker" | "general";
};

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const escapeHtml = (input: string) =>
  input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Payload;

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const organization = (body.organization || "").trim();
    const phone = (body.phone || "").trim();
    const subject = (body.subject || "General Inquiry").trim();
    const message = (body.message || "").trim();
    const userType = body.userType || "general";

    // Validate
    if (!name || !email || !message || !subject) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: "Invalid email address" },
        { status: 400 },
      );
    }

    // Env config
    const SMTP_USER = process.env.EMAIL_USER;
    const SMTP_PASS = process.env.EMAIL_PASS;

    // Where the admin email should go (defaults to EMAIL_USER)
    const ADMIN_TO = process.env.CONTACT_TO_EMAIL || SMTP_USER;

    if (!SMTP_USER || !SMTP_PASS || !ADMIN_TO) {
      return NextResponse.json(
        { success: false, message: "Email server not configured" },
        { status: 500 },
      );
    }

    // Transport (use env if you want, fallback to your host)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "mail.contactonlinesolutions.co.za",
      port: Number(process.env.SMTP_PORT || 465),
      secure: (process.env.SMTP_SECURE ?? "true") === "true",
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    // Escape for HTML templates
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeOrg = escapeHtml(organization || "N/A");
    const safePhone = escapeHtml(phone || "N/A");
    const safeSubject = escapeHtml(subject);
    const safeUserType = escapeHtml(userType);
    const safeMessage = escapeHtml(message);

    // 1️⃣ Email to your business inbox
    await transporter.sendMail({
      from: `"Ambassadex Website" <${SMTP_USER}>`, // MUST be your mailbox/domain
      to: ADMIN_TO,
      replyTo: email, // reply goes to the user
      subject: `📩 ${safeSubject} — ${name}`,
      text: [
        "New Contact Form Submission",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "N/A"}`,
        `Organization: ${organization || "N/A"}`,
        `User Type: ${userType}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; padding: 16px; background: #f9fafb; color: #333;">
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <p><strong>Organization:</strong> ${safeOrg}</p>
          <p><strong>User Type:</strong> ${safeUserType}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #ccc;" />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${safeMessage}</p>
        </div>
      `,
    });

    // 2️⃣ Auto-reply to user
    await transporter.sendMail({
      from: `"Ambassadex Support" <${SMTP_USER}>`,
      to: email,
      subject: `✅ We’ve received your message, ${name}`,
      text: [
        `Hi ${name},`,
        "",
        "Thanks for reaching out to Ambassadex.",
        "We’ve received your message and will respond within 24 hours.",
        "",
        "Your message:",
        message,
        "",
        "Regards,",
        "Ambassadex Team",
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; background: #f9fafb; color: #333; padding: 20px;">
          <h2 style="color: #59a52c;">Thank you for reaching out!</h2>
          <p>Hi ${safeName},</p>
          <p>
            We’ve received your message and our team will get back to you within
            <strong>24 hours</strong>.
          </p>
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #ddd;" />
          <p><strong>Your message:</strong></p>
          <blockquote style="border-left: 4px solid #59a52c; padding-left: 10px; color: #555; white-space: pre-wrap;">
            ${safeMessage}
          </blockquote>
          <p style="margin-top: 20px;">
            Best regards,<br />
            <strong>Ambassadex Team</strong>
          </p>
          <p style="font-size: 12px; color: #888;">Durban, South Africa</p>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Emails sent successfully!",
    });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send email" },
      { status: 500 },
    );
  }
}
