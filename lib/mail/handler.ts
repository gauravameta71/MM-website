import { createHash } from "node:crypto";
import { composeEnquiry, InvalidEnquiry, type EnquiryKind, type EnquiryMessage } from "./validation.ts";

const MAX_BYTES = 32768;
const WINDOW = 15 * 60 * 1000;
// Bounded, best-effort protection per warm server instance. Edge-level limits can supplement it.
export function createEnquiryLimiter(now: () => number = Date.now) {
  const entries = new Map<string,{ count: number; reset: number }>();
  return (identity: string) => {
    const time = now();
    for (const [key,value] of entries) if (value.reset <= time) entries.delete(key);
    const key = createHash("sha256").update(identity).digest("hex");
    const entry = entries.get(key);
    if (entry && entry.count >= 5) return false;
    if (!entry && entries.size >= 5000) return false;
    entries.set(key, { count: (entry?.count || 0) + 1, reset: entry?.reset || time + WINDOW });
    return true;
  };
}
const allow = createEnquiryLimiter();

function json(status: number, error?: string) {
  return Response.json(error ? { ok: false, error } : { ok: true }, { status, headers: { "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": "900" } : {}) } });
}

export function createEnquiryHandler(kind: EnquiryKind, send: (message: EnquiryMessage) => Promise<void>, limit = allow) {
  return async (request: Request) => {
    if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST", "Cache-Control": "no-store" } });
    const origin = request.headers.get("origin");
    const allowed = new Set(["https://morynnetwork.com", "https://www.morynnetwork.com"]);
    // Same-origin deployed previews and localhost work without enabling arbitrary origins.
    allowed.add(new URL(request.url).origin);
    if (!origin || !allowed.has(origin) || request.headers.get("sec-fetch-site") === "cross-site") return json(403,"Request not allowed.");
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return json(415,"Use JSON.");
    const identity = request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() || "local";
    if (!limit(identity)) return json(429,"Please try again later or email us directly.");
    if (Number(request.headers.get("content-length")) > MAX_BYTES) return json(413,"Message too large.");
    let input: unknown;
    try {
      const reader = request.body?.getReader();
      if (!reader) return json(400,"Check the form fields.");
      const decoder = new TextDecoder();
      let text = "";
      let bytes = 0;
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        bytes += chunk.value.byteLength;
        if (bytes > MAX_BYTES) { await reader.cancel(); return json(413,"Message too large."); }
        text += decoder.decode(chunk.value,{ stream: true });
      }
      text += decoder.decode();
      input = JSON.parse(text);
    } catch { return json(400,"Check the form fields."); }
    let message: EnquiryMessage | null;
    try { message = composeEnquiry(input,kind); }
    catch (error) { if (error instanceof InvalidEnquiry) return json(400,"Check the form fields."); throw error; }
    if (!message) return json(200);
    try {
      await send(message);
      return json(200);
    } catch {
      // Never log the SMTP error, credentials or visitor's message.
      console.error("Enquiry mail delivery failed.");
      return json(503,"Your message has not been sent. Try again or email us directly.");
    }
  };
}
