import test from "node:test";
import assert from "node:assert/strict";
import { createEnquiryHandler, createEnquiryLimiter } from "./handler.ts";
import { composeEnquiry, type EnquiryMessage } from "./validation.ts";

const valid = { name: "Sample visitor", email: "visitor@example.com", message: "Can you work with an existing reporting system?" };
function request(input: unknown, headers: Record<string,string> = {}) {
  return new Request("https://morynnetwork.com/api/quick-enquiry/", { method: "POST", headers: { origin: "https://morynnetwork.com", "content-type": "application/json", ...headers }, body: JSON.stringify(input) });
}
function handler(send: (message: EnquiryMessage) => Promise<void>) { return createEnquiryHandler("quick",send,()=>true); }

test("quick enquiry needs only name, email and question; recipient/subject cannot be supplied by a visitor", async () => {
  const sent: EnquiryMessage[] = [];
  const response = await handler(async message => { sent.push(message); })(request({ ...valid, to: "other@example.com", _subject: "Override", html: "<script>ignored</script>" }));
  assert.equal(response.status,200);
  assert.deepEqual(sent[0].replyTo,{ name: valid.name, address: valid.email });
  assert.equal(sent[0].subject,"Moryn Network — Quick enquiry");
  assert.match(sent[0].text,/Can you work with/);
  assert.equal("to" in sent[0],false);
  assert.equal("html" in sent[0],false);
});

test("invalid fields, header injection, cross-origin and non-JSON requests never send mail", async () => {
  let calls = 0;
  const submit = handler(async () => { calls++; });
  for (const payload of [{ ...valid, email: "a@example.com\r\nBcc: victim@example.com" },{ ...valid, name: "Name\nBcc" },{ ...valid, message: " " },{ ...valid, message: "a".repeat(4001) },[valid]]) assert.equal((await submit(request(payload))).status,400);
  assert.equal((await submit(request(valid,{ origin: "https://other.example" }))).status,403);
  assert.equal((await submit(request(valid,{ "sec-fetch-site": "cross-site" }))).status,403);
  assert.equal((await submit(request(valid,{ "content-type": "text/plain" }))).status,415);
  assert.equal(calls,0);
});

test("body limits, honeypot and method restrictions are enforced before sending", async () => {
  let calls = 0;
  const submit = handler(async () => { calls++; });
  assert.equal((await submit(request({ ...valid, _gotcha: "spam" }))).status,200);
  assert.equal((await submit(request({ ...valid, message: "a".repeat(33000) }))).status,413);
  assert.equal((await submit(request(valid,{ "content-length": "40000" }))).status,413);
  assert.equal((await submit(new Request("https://morynnetwork.com/api/quick-enquiry/"))).status,405);
  assert.equal(calls,0);
});

test("SMTP rejection is a failure response, never a false success", async () => {
  const response = await handler(async () => { throw new Error("secret SMTP detail"); })(request(valid));
  assert.equal(response.status,503);
  const text = await response.text();
  assert.doesNotMatch(text,/secret SMTP/);
  assert.match(text,/not been sent/);
  assert.equal(response.headers.get("cache-control"),"no-store");
});

test("per-instance limiter expires entries and returns retry metadata", async () => {
  let time = 1000;
  const limit = createEnquiryLimiter(()=>time);
  const submit = createEnquiryHandler("quick",async () => {},limit);
  for (let index = 0; index < 5; index++) assert.equal((await submit(request(valid))).status,200);
  const response = await submit(request(valid));
  assert.equal(response.status,429);
  assert.equal(response.headers.get("retry-after"),"900");
  time += 15 * 60 * 1000;
  assert.equal((await submit(request(valid))).status,200);
});

test("project enquiries retain project context while requiring the fuller brief", () => {
  assert.throws(()=>composeEnquiry(valid,"project"));
  const message = composeEnquiry({ ...valid, company: "Example consultancy", service: "Data & Reporting", relationship: "White-label partnership", budget: "", nda: true },"project");
  assert.equal(message?.subject,"Moryn Network — Project enquiry");
  assert.match(message!.text,/Example consultancy/);
  assert.match(message!.text,/Confidentiality agreement requested: Yes/);
});
