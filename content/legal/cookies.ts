import type { LegalDoc } from "./types";

export const COOKIES: LegalDoc = {
  title: "Cookie policy",
  word: "Cookies",
  updated: "13 December 2026",
  draft: true,
  intro: "A cookie is a small file a website can store on your device. This page says what this site stores, and why.",
  sections: [
    {
      title: "What this site stores",
      body: [
        "This site does not set cookies for analytics, advertising or tracking, and it does not show third-party advertising.",
        "The fonts used on the site are served from our own server, so your browser does not contact a font provider when you visit.",
      ],
    },
    {
      title: "Enquiry form",
      body: [
        "Submitting the enquiry form sends your details to us to reply to your enquiry. It does not place a cookie on your device.",
      ],
    },
    {
      title: "Controlling cookies",
      body: [
        "Your browser lets you view, block and delete cookies. Because this site does not set any, changing those settings will not affect how it works. If we add cookies in future, this page will say which ones, why we use them, and how to turn them off.",
      ],
    },
    {
      title: "Changes to this policy",
      body: [
        "We update this policy when what the site stores changes. The date at the top shows when it last changed.",
      ],
    },
  ],
};
