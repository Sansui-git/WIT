import "../testing/hooks.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { CRM_SECRET, CRM_URL, crmFailures, crmSaved, submission } from "../testing/submission.mjs";

const { buildCrmBody, crmSettings, isSubmissionId, sendToCrm, submissionIdFor } = await import("./crm.ts");

const example = JSON.parse(readFileSync(new URL("../testing/crm-body-example.json", import.meta.url), "utf8"));
const lead = { name: "Pat Example", phone: "780-555-0142" };
const now = new Date("2026-12-23T17:30:00.000Z");
const build = (over = {}) =>
  buildCrmBody({ submissionId: submission.submissionId, lead, visit: {}, userAgent: null, now, ...over });

test("a full submission gives the saved example exactly", () => {
  const { email, interest, who, time, message } = submission;
  assert.deepEqual(
    build({ lead: { ...lead, email, postal: "T5A 1B2", interest, who, time, message }, visit: submission, userAgent: "ExampleBrowser/1.0" }),
    example
  );
});

test("what was not given is left out", () => {
  const visit = { gclid: "", fbclid: null, utm_source: "", utm_medium: 7, pageUrl: "https://bath.example.com/" };
  assert.deepEqual(build({ lead: { ...lead, email: undefined, message: "", who: "" }, visit }), {
    submissionId: example.submissionId,
    submittedAt: example.submittedAt,
    name: "Pat Example",
    phone: "780-555-0142",
    consent: true,
    consentWording: example.consentWording,
    pageUrl: "https://bath.example.com/",
  });
  assert.equal(build().pageUrl, "");
});

test("what the visitor is interested in is included when chosen", () => {
  assert.equal(build({ lead: { ...lead, interest: "Walk-in shower" } }).interest, "Walk-in shower");
  assert.ok(!("interest" in build({ lead: { ...lead, interest: "" } })));
});

const CUT = " [cut: the full message is in the email]";
const bytes = (body) => Buffer.byteLength(JSON.stringify(body));

test("a message that makes the body too big is shortened to fit, and nothing else is", () => {
  const fbclid = "F".repeat(5000);
  for (const text of ["浴室".repeat(2500), "🛁".repeat(2500), '"\n'.repeat(2500), "é".repeat(5000)]) {
    const full = { lead: { ...lead, email: "pat@example.com", message: text }, visit: { ...submission, fbclid } };
    const body = build(full);
    assert.ok(bytes(body) <= 15_000 && bytes(body) > 14_900, `${bytes(body)} bytes`);
    assert.ok(body.message.endsWith(CUT));
    assert.ok(text.startsWith(body.message.slice(0, -CUT.length)));
    assert.ok(body.message.isWellFormed(), "no half character is left");
    const { message, ...rest } = body;
    assert.deepEqual(rest, build({ ...full, lead: { ...full.lead, message: "" } }));
    assert.equal(rest.fbclid, fbclid);
  }
});

test("a message that fits is left alone, and one over the CRM's 5000 characters says that it was cut", () => {
  const message = "x".repeat(5000);
  assert.equal(build({ lead: { ...lead, message } }).message, message);
  const cut = build({ lead: { ...lead, message: message + "x" } }).message;
  assert.equal(cut, "x".repeat(5000 - CUT.length) + CUT);
});

test("the page address is cut at the CRM's 500 characters", () => {
  assert.equal(build({ visit: { pageUrl: "https://bath.example.com/?a=" + "x".repeat(600) } }).pageUrl.length, 500);
});

test("a lead without a phone has no phone field", () => {
  for (const phone of ["", undefined]) {
    assert.ok(!("phone" in build({ lead: { name: "Pat Example", phone, email: "pat@example.com" } })));
  }
});

test("an id made here is the same for the same request on the same day in Alberta, and otherwise another", () => {
  const at = new Date("2026-12-23T23:59:00Z");
  const id = submissionIdFor(lead, at);
  assert.ok(isSubmissionId(id));
  assert.equal(submissionIdFor({ ...lead }, new Date("2026-12-24T00:01:00Z")), id);
  const others = [submissionIdFor(lead, new Date("2026-12-24T20:00:00Z"))];
  for (const field of ["name", "phone", "email", "postal", "interest", "who", "time", "message"]) {
    others.push(submissionIdFor({ ...lead, [field]: "other" }, at));
  }
  assert.equal(new Set([id, ...others]).size, 10);
});

test("click ids go through unchanged, and only the first 5000 or 500 characters of long values", () => {
  assert.equal(build({ visit: { fbclid: "IwAR aB_c-" } }).fbclid, "IwAR aB_c-");
  const long = "x".repeat(9000);
  const body = build({ lead: { ...lead, name: long, message: long }, visit: { fbclid: long, gclid: long, utm_term: long } });
  assert.deepEqual(
    [body.name, body.message, body.fbclid, body.gclid, body.utm.term].map((v) => v.length),
    [200, 5000, 5000, 500, 500]
  );
});

test("forwarding is on only with an https address and a secret", () => {
  const settings = (url, secret) => crmSettings({ CRM_INTAKE_URL: url, CRM_INTAKE_SECRET: secret });
  assert.deepEqual(settings(` ${CRM_URL} `, ` ${CRM_SECRET}\n`), { url: CRM_URL, secret: CRM_SECRET });
  for (const url of [undefined, "", "crm.example.com", "https://", "http://crm.example.com/api/intake/website"]) {
    assert.equal(settings(url, CRM_SECRET), null);
  }
  for (const secret of [undefined, "", "  "]) assert.equal(settings(CRM_URL, secret), null);
});

test("a submission id has the shape the CRM accepts", () => {
  assert.ok(isSubmissionId(submission.submissionId));
  assert.ok(isSubmissionId(submission.submissionId.toUpperCase()));
  for (const bad of [undefined, null, 5, "", "abc", `${submission.submissionId}0`, `${submission.submissionId}\n`]) {
    assert.equal(isSubmissionId(bad), false);
  }
});

test("the lead is posted once, with the secret in the Authorization header only", async () => {
  const calls = [];
  const fetchFn = async (...call) => (calls.push(call), crmSaved());
  assert.equal(await sendToCrm(example, { url: CRM_URL, secret: CRM_SECRET }, fetchFn), "saved");
  assert.equal(calls.length, 1);
  const [url, { signal, ...init }] = calls[0];
  assert.equal(url, CRM_URL);
  assert.ok(signal instanceof AbortSignal);
  assert.deepEqual(init, {
    method: "POST",
    headers: { Authorization: `Bearer ${CRM_SECRET}`, "Content-Type": "application/json" },
    body: JSON.stringify(example),
    redirect: "error",
    cache: "no-store",
  });
  assert.ok(!init.body.includes(CRM_SECRET));
});

for (const [name, answer] of Object.entries(crmFailures)) {
  test(`${name} gives "not-saved"`, async () => {
    const fetchFn = async (_url, init) => answer(init);
    assert.equal(await sendToCrm(example, { url: CRM_URL, secret: CRM_SECRET }, fetchFn), "not-saved");
  });
}

test("a CRM that does not answer is given up on after 5 seconds", async (t) => {
  const limit = AbortSignal.timeout.bind(AbortSignal);
  const timeout = t.mock.method(AbortSignal, "timeout", () => limit(20));
  const keepAlive = setTimeout(() => {}, 5000);
  const fetchFn = (_url, { signal }) =>
    new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason)));
  assert.equal(await sendToCrm(example, { url: CRM_URL, secret: CRM_SECRET }, fetchFn), "not-saved");
  clearTimeout(keepAlive);
  assert.deepEqual(timeout.mock.calls.map((c) => c.arguments), [[5000]]);
});
