import "../../../testing/hooks.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { beforeEach, test } from "node:test";
import { CRM_SECRET, CRM_URL, crmFailures, crmSaved, submission } from "../../../testing/submission.mjs";

const example = JSON.parse(readFileSync(new URL("../../../testing/crm-body-example.json", import.meta.url), "utf8"));
const USUAL_SUBJECT = "New consultation request — Pat Example (Walk-in shower)";
const RESEND_URL = "https://api.resend.com/emails";

// The mail settings are read when the route loads. Invented key: every request goes to the fake `fetch` below.
delete process.env.LEAD_TO_EMAIL;
delete process.env.LEAD_FROM_EMAIL;
process.env.RESEND_API_KEY = "re_invented";
const { POST } = await import("./route.ts");
delete process.env.RESEND_API_KEY;
const { POST: postWithoutMailKey } = await import("./route.ts?without-mail-key");

const emailSent = () => Response.json({ id: "email-1" });
const emailRefused = () => Response.json({ name: "application_error", message: "Mail is down" }, { status: 500 });

let crm, mail, crmCalls, emails, order, logged;
globalThis.fetch = async (url, init) => {
  if (url === CRM_URL) {
    crmCalls.push(init);
    const answer = await crm(init);
    order.push("crm answered");
    return answer;
  }
  assert.equal(url, RESEND_URL, "no other address may be called");
  order.push("email");
  emails.push(JSON.parse(init.body));
  return mail();
};

beforeEach((t) => {
  [crm, mail, crmCalls, emails, order, logged] = [crmSaved, emailSent, [], [], [], []];
  for (const level of ["log", "info", "warn", "error"]) t.mock.method(console, level, (...args) => void logged.push(args.map(String).join(" ")));
  process.env.CRM_INTAKE_URL = CRM_URL;
  process.env.CRM_INTAKE_SECRET = CRM_SECRET;
});

async function send(over = {}, { headers = {}, post = POST } = {}) {
  const res = await post(
    new Request("https://bath.example.com/api/consultation", {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": "ExampleBrowser/1.0", ...headers },
      body: JSON.stringify({ ...submission, ...over }),
    })
  );
  return { status: res.status, body: await res.json() };
}
const ok = { status: 200, body: { ok: true } };
const failed = { status: 500, body: { ok: false, error: "Could not send your request. Please try again." } };
const forwarded = () => crmCalls.map((c) => JSON.parse(c.body));

test("forwards the expected body", async () => {
  assert.deepEqual(await send(), ok);
  const [{ submittedAt, ...body }] = forwarded();
  assert.ok(Math.abs(Date.now() - Date.parse(submittedAt)) < 60_000);
  assert.deepEqual({ ...body, submittedAt: example.submittedAt }, example);
  assert.deepEqual(emails.map((e) => e.subject), [USUAL_SUBJECT]);
  assert.deepEqual(order, ["crm answered", "email"]);
  assert.deepEqual(logged, []);
});

test("nothing but the listed fields is forwarded", async () => {
  await send(
    { extra: "PLANTED", submittedAt: "PLANTED", consentWording: "PLANTED", userAgent: "PLANTED", utm: { source: "PLANTED" }, utm_id: "PLANTED" },
    { headers: { Cookie: "session=PLANTED", "X-Forwarded-For": "203.0.113.9", Referer: "https://PLANTED.example.com" } }
  );
  assert.deepEqual(Object.keys(forwarded()[0]).sort(), Object.keys(example).sort());
  assert.doesNotMatch(JSON.stringify(crmCalls), /PLANTED|203\.0\.113\.9/i);
});

test("missing settings change nothing", async () => {
  const settings = [
    [undefined, CRM_SECRET],
    [CRM_URL, undefined],
    [CRM_URL.replace("https", "http"), CRM_SECRET],
  ];
  for (const [url, secret] of settings) {
    [emails, logged] = [[], []];
    delete process.env.CRM_INTAKE_URL;
    delete process.env.CRM_INTAKE_SECRET;
    if (url) process.env.CRM_INTAKE_URL = url;
    if (secret) process.env.CRM_INTAKE_SECRET = secret;

    mail = emailSent;
    assert.deepEqual(await send({ submissionId: undefined }), ok);
    assert.deepEqual(emails.map((e) => e.subject), [USUAL_SUBJECT]);
    assert.deepEqual(logged, []);
    mail = emailRefused;
    assert.deepEqual(await send(), failed);
    assert.deepEqual(await send({}, { post: postWithoutMailKey }), ok);
    assert.deepEqual(crmCalls, []);
  }
});

for (const [name, answer] of Object.entries(crmFailures)) {
  const title = name === "a timeout" ? "a CRM timeout still emails, marked not saved" : `${name} still emails, marked not saved`;
  test(title, async () => {
    crm = answer;
    assert.deepEqual(await send(), ok);
    assert.deepEqual(emails.map((e) => e.subject), [`NOT SAVED TO CRM: ${USUAL_SUBJECT}`]);
    assert.deepEqual(logged, ["Lead not saved to CRM"]);
  });
}

test("the same submission id is sent on a retry", async () => {
  crm = crmFailures["a 503"];
  mail = emailRefused;
  assert.deepEqual(await send(), failed);
  crm = crmSaved;
  assert.deepEqual(await send(), ok);
  assert.deepEqual(forwarded().map((b) => b.submissionId), [submission.submissionId, submission.submissionId]);
});

test("without an id from the browser, the server makes one that a retry gets again", async () => {
  for (const submissionId of [undefined, null, ""]) assert.deepEqual(await send({ submissionId }), ok);
  await send({ submissionId: undefined, message: "Another request." });
  const ids = forwarded().map((b) => b.submissionId);
  assert.match(ids[0], /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/);
  assert.deepEqual([ids[1], ids[2]], [ids[0], ids[0]]);
  assert.notEqual(ids[3], ids[0]);
});

test("the email has the full message and the interest when the CRM gets a shortened message", async () => {
  const message = "浴室".repeat(4000);
  await send({ message, fbclid: "F".repeat(5000) });
  assert.ok(Buffer.byteLength(crmCalls[0].body) <= 15_000);
  // The site keeps the first 5000 characters of a message.
  assert.ok(emails[0].text.includes(`Message: ${message.slice(0, 5000)}`));
  assert.ok(emails[0].text.includes("Interested in: Walk-in shower"));
});

test("the visitor sees success when only the CRM accepted the lead", async () => {
  mail = emailRefused;
  assert.deepEqual(await send(), ok);
});

test("both failing gives the failure message, and nothing about the CRM in the answer or the logs", async () => {
  crm = crmFailures["a network error"];
  mail = emailRefused;
  assert.deepEqual(await send(), failed);
  assert.equal(logged.length, 2);
  assert.equal(logged[0], "Lead not saved to CRM");
  assert.doesNotMatch(logged.join(), new RegExp(`CRM-ERROR-TEXT|crm\\.example\\.com|${CRM_SECRET}|555-0142`));
});

test("a mail service that does not answer is given up on after 10 seconds", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  mail = () => (setImmediate(() => t.mock.timers.tick(10_000)), new Promise(() => {}));
  assert.deepEqual(await send(), ok);
  crm = crmFailures["a 503"];
  assert.deepEqual(await send(), failed);
});

test("without a mail key, only the CRM can accept the lead", async () => {
  assert.deepEqual(await send({}, { post: postWithoutMailKey }), ok);
  crm = crmFailures["a 503"];
  assert.deepEqual(await send({}, { post: postWithoutMailKey }), failed);
  assert.deepEqual(emails, []);
});

test("the trap field forwards and emails nothing", async () => {
  assert.deepEqual(await send({ leave_blank: "Bots Inc" }), ok);
  assert.deepEqual([crmCalls, emails], [[], []]);
});

test("a submission the site refuses is not forwarded: unticked consent, invalid input, a malformed submission id", async () => {
  const refused = [
    [{ consent: undefined }, "consent"],
    [{ consent: "false" }, "consent"],
    [{ name: " " }, "name"],
    [{ phone: "555" }, "phone"],
    [{ submissionId: 5 }, "submissionId"],
    [{ submissionId: "abc" }, "submissionId"],
  ];
  for (const [over, field] of refused) {
    assert.deepEqual(await send(over), { status: 400, body: { ok: false, error: "Validation failed.", fields: [field] } });
  }
  assert.deepEqual([crmCalls, emails], [[], []]);
});
