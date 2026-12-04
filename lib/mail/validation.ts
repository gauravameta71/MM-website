export type EnquiryKind = "quick" | "project";
export type EnquiryMessage = { replyTo: { name: string; address: string }; subject: string; text: string };
export class InvalidEnquiry extends Error {}

export function validEmail(value: string) {
  return value.length <= 254 && !/[\r\n\0]/.test(value) && /^[^\s@<>(),;:\[\]\\"]+@[^\s@<>(),;:\[\]\\"]+\.[^\s@<>(),;:\[\]\\"]+$/.test(value);
}

export function composeEnquiry(input: unknown, kind: EnquiryKind): EnquiryMessage | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new InvalidEnquiry();
  const values = input as Record<string, unknown>;
  if (typeof values._gotcha === "string" && values._gotcha.trim()) return null;
  function field(key: string, max: number, required = true, singleLine = false): string {
    const value = values[key];
    if (value === undefined && !required) return "";
    if (typeof value !== "string") throw new InvalidEnquiry();
    const text = value.trim();
    if ((required && !text) || text.length > max || text.includes("\0") || (singleLine && /[\r\n]/.test(text))) throw new InvalidEnquiry();
    return text;
  }
  const name = field("name",120,true,true);
  const email = field("email",254,true,true);
  const message = field("message",kind === "quick" ? 4000 : 6000);
  if (!validEmail(email)) throw new InvalidEnquiry();
  const subject = kind === "quick" ? "Moryn Network — Quick enquiry" : "Moryn Network — Project enquiry";
  const context = kind === "project" ? [
    `Company: ${field("company",160,true,true)}`,
    `Capability: ${field("service",100,true,true)}`,
    `Working arrangement: ${field("relationship",100,true,true)}`,
    `Indicative budget: ${field("budget",100,false,true) || "Not provided"}`,
    `Confidentiality agreement requested: ${values.nda === true ? "Yes" : "No"}`,
  ] : [];
  return {
    replyTo: { name, address: email },
    subject,
    text: [subject, "", `Name: ${name}`, `Email: ${email}`, ...context, "", kind === "quick" ? "Question:" : "Project context:", message].join("\n"),
  };
}
