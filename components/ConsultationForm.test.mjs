import "../testing/hooks.mjs";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { beforeEach, test } from "node:test";
import { submission } from "../testing/submission.mjs";

// The form is run without a page: its state lives in `slots`, and `mount` starts a new one.
// `require`, because the form gets the hooks as they are when React is first imported.
const React = createRequire(import.meta.url)("react");
let slots, next;
const slot = (initial) => {
  const i = next++;
  slots[i] ??= { value: initial };
  return slots[i];
};
React.useState = (initial) => {
  const s = slot(initial);
  return [s.value, (value) => void (s.value = value)];
};
React.useEffect = (effect) => void effect();
React.useRef = (initial) => (slot({ current: initial })).value;

const { default: ConsultationForm } = await import("./ConsultationForm.tsx");
const { default: LandingMemory } = await import("./LandingMemory.tsx");
const { consultationConsentWording } = await import("../lib/site.ts");

const mount = () => (slots = []);
const render = () => ((next = 0), ConsultationForm());
const typed = Object.fromEntries(
  ["name", "phone", "email", "postal", "interest", "who", "time", "message", "leave_blank", "consent"].map((k) => [k, submission[k]])
);
let sent, answer;
globalThis.FormData = class extends Map {
  constructor() {
    super(Object.entries(typed));
  }
};
globalThis.fetch = async (url, init) => {
  assert.equal(url, "/api/consultation");
  sent.push(JSON.parse(init.body));
  return new Response(null, { status: answer });
};
const submit = () => render().props.onSubmit({ preventDefault() {}, currentTarget: { reset() {} } });

beforeEach(() => {
  mount();
  sent = [];
  answer = 200;
  globalThis.window = { location: new URL(submission.pageUrl) };
});

test("the form sends what was typed, the page address and the values in it", async () => {
  await submit();
  const { submissionId, ...rest } = sent[0];
  const { submissionId: _, ...expected } = submission;
  assert.deepEqual(rest, expected);
  assert.match(submissionId, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});

test("values that are not in the page address are not sent", async () => {
  window.location = new URL("https://bath.example.com/request-a-consultation?gclid=&other=1");
  await submit();
  assert.deepEqual(Object.keys(sent[0]).sort(), [...Object.keys(typed), "pageUrl", "submissionId"].sort());
});

for (const landing of ["/", "/walk-in-showers", "/tub-or-shower"]) {
  test(`the ad values of a visitor who lands on ${landing} are sent from the request page, with that page's own address`, async () => {
    window.location.pathname = landing;
    const items = {};
    window.sessionStorage = { getItem: (k) => items[k] ?? null, setItem: (k, v) => void (items[k] = v) };
    LandingMemory();
    const pageUrl = "https://bath.example.com/request-a-consultation";
    window.location = new URL(pageUrl);
    LandingMemory();
    await submit();
    const { submissionId, ...rest } = sent[0];
    const { submissionId: _, ...expected } = submission;
    assert.deepEqual(rest, { ...expected, pageUrl });
  });
}

test("blocked sessionStorage does not break the page or the form", async () => {
  Object.defineProperty(window, "sessionStorage", {
    get() {
      throw new DOMException("denied", "SecurityError");
    },
  });
  LandingMemory();
  await submit();
  assert.equal(sent[0].gclid, submission.gclid);
});

test("a double-click and a retry after an error send the same submission id, another form another one", async () => {
  answer = 500;
  await Promise.all([submit(), submit()]);
  await submit();
  mount();
  await submit();
  const ids = sent.map((s) => s.submissionId);
  assert.equal(ids.length, 4);
  assert.equal(new Set(ids.slice(0, 3)).size, 1);
  assert.notEqual(ids[3], ids[0]);
});

test("a browser without crypto.randomUUID still sends the form", async () => {
  Object.defineProperty(crypto, "randomUUID", { value: undefined, configurable: true });
  await submit();
  delete crypto.randomUUID;
  assert.match(sent[0].submissionId, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});

test("the text beside the box is the wording the CRM is given", () => {
  const texts = [];
  const walk = (node) => {
    if (Array.isArray(node)) node.forEach(walk);
    else if (node?.type === "label" && node.props.htmlFor === "field-consent") texts.push(node.props.children[0]);
    else if (node?.props) walk(node.props.children);
  };
  walk(render());
  assert.deepEqual(texts, [consultationConsentWording]);
  assert.equal(
    consultationConsentWording,
    "I agree that Edmonton Walk-In Bath Experts may contact me by phone, text message and email about my consultation request. I can ask them to stop at any time."
  );
});

test("the note under the form says what the details are used for, and links to the policy", () => {
  const text = (node) =>
    Array.isArray(node) ? node.map(text).join("") : typeof node === "string" ? node : node?.props ? text(node.props.children) : "";
  const linksToPolicy = (node) =>
    Array.isArray(node)
      ? node.some(linksToPolicy)
      : node?.props?.href === "/privacy-policy" || (node?.props ? linksToPolicy(node.props.children) : false);
  const notes = [];
  const walk = (node) => {
    if (Array.isArray(node)) node.forEach(walk);
    else if (node?.type === "p" && linksToPolicy(node.props.children)) notes.push(text(node));
    else if (node?.props) walk(node.props.children);
  };
  walk(render());
  assert.equal(notes.length, 1);
  assert.match(notes[0], /We use your details to respond to your request and to follow up on it\. Read our Privacy Policy\.$/);
  // The site keeps each request in the CRM and notes the ad it came from, so "only to respond" would not be true.
  assert.doesNotMatch(notes[0], /only use your details/);
});
