import "../../testing/hooks.mjs";
import assert from "node:assert/strict";
import { test } from "node:test";

const { default: PrivacyPage } = await import("./page.tsx");

/** The page's words, with every run of spaces and line breaks as one space. */
const words = (node) =>
  Array.isArray(node) ? node.map(words).join(" ") : typeof node === "string" ? node : node?.props ? words(node.props.children) : "";
const policy = words(PrivacyPage()).replace(/\s+/g, " ");

// Each line is something the site does once requests go to the CRM. The policy has to say it.
test("the policy says what the site does with a request", () => {
  for (const said of [
    /the website also notes which advertisement or campaign brought you here/,
    /removed when you close the tab/,
    /the type of browser and device you used/,
    /by phone, text message and email about your request/,
    /saved in our customer records system/,
    /outside Canada, mainly in the United States/,
    /does not set cookies and does not use website analytics tools/,
  ]) {
    assert.match(policy, said);
  }
});

test("the policy covers telling Meta about a lead, and the automated phone assistant", () => {
  assert.match(policy, /we may tell Meta \(Facebook\) that a request was received/);
  assert.match(policy, /We do not send your name, your message or your postal code/);
  assert.match(policy, /made or answered by an automated phone assistant/);
  assert.match(policy, /Calls may be recorded/);
});

test("the policy no longer makes the two promises the site would break", () => {
  assert.doesNotMatch(policy, /We only collect the information you choose to give us/);
  assert.doesNotMatch(policy, /may only use your information to deliver our messages/);
});
