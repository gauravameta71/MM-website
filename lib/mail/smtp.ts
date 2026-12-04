import "server-only";
import nodemailer from "nodemailer";
import { validEmail, type EnquiryMessage } from "./validation.ts";

const recipient = "gaurav@morynnetwork.com";

export async function sendEnquiry(message: EnquiryMessage): Promise<void> {
  const user = process.env.SMTP_USER?.trim() || recipient;
  const pass = process.env.SMTP_APP_PASSWORD?.replace(/\s/g, "");
  if (!validEmail(user) || !pass) throw new Error("Mail is not configured");
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
    dnsTimeout: 5000,
    disableFileAccess: true,
    disableUrlAccess: true,
    logger: false,
    debug: false,
  });
  try {
    const result = await transport.sendMail({
      from: { name: "Moryn Network website", address: user },
      to: recipient,
      replyTo: message.replyTo,
      subject: message.subject,
      text: message.text,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (!result.accepted?.some(address => String(address).toLowerCase() === recipient) || result.rejected?.length) throw new Error("Mail not accepted");
  } finally { transport.close(); }
}
