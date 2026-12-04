import { createEnquiryHandler } from "@/lib/mail/handler";
import { sendEnquiry } from "@/lib/mail/smtp";

export const runtime = "nodejs";
export const maxDuration = 30;
export const POST = createEnquiryHandler("project",sendEnquiry);
