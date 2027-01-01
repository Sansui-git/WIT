/** What the form sends for an invented person, and the settings of an invented CRM. */
export const submission = {
  name: " Pat Example ",
  phone: "780-555-0142",
  email: "pat@example.com",
  postal: "t5a 1b2",
  interest: "Walk-in shower",
  who: "My parent or relative",
  time: "Morning",
  message: "Mom needs a tub with a door.",
  leave_blank: "",
  consent: "on",
  submissionId: "3f2b8c1e-5a4d-4e6f-8a9b-0c1d2e3f4a5b",
  pageUrl:
    "https://bath.example.com/?utm_source=google&utm_medium=cpc&utm_campaign=Tubs&utm_term=walk+in+tub&utm_content=ad1&gclid=G-AbC_1&fbclid=F-xYz_2#consultation",
  gclid: "G-AbC_1",
  fbclid: "F-xYz_2",
  utm_source: "google",
  utm_medium: "cpc",
  utm_campaign: "Tubs",
  utm_term: "walk in tub",
  utm_content: "ad1",
};

export const CRM_URL = "https://crm.example.com/api/intake/website";
export const CRM_SECRET = "invented-secret-for-tests-0123456789";

export const crmSaved = () => Response.json({ ok: true });

/** Every way the CRM can fail to accept a lead. */
export const crmFailures = {
  "a 404": () => new Response(null, { status: 404 }),
  "a 500": () => new Response("CRM-ANSWER-TEXT", { status: 500 }),
  "a 503": () => new Response(null, { status: 503 }),
  "a timeout": () => Promise.reject(new DOMException("CRM-ERROR-TEXT", "TimeoutError")),
  "a network error": () => Promise.reject(new TypeError("CRM-ERROR-TEXT")),
  // What fetch does with a redirect when told `redirect: "error"`; without that it would follow it and look saved.
  "a redirect": (init) => (init.redirect === "error" ? Promise.reject(new TypeError("unexpected redirect")) : crmSaved()),
  "a 200 from a page that is not the CRM's door": () => new Response("<!DOCTYPE html>"),
};
