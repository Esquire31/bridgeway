/* Primary pages, shared by the header, mobile menu and footer. */
export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/standards", label: "Standards" },
  { href: "/company", label: "Company" },
];

export const CONTACT_LINK = { href: "/contact", label: "Contact" };

/* PLACEHOLDER: the domain is undecided; replace before launch. Used for metadata, robots.txt and the sitemap. */
export const SITE_URL = "https://bridgeway.example";

/* PLACEHOLDER: the domain is undecided; replace before launch. Shown on the contact page, the footer and the privacy policy. */
export const CONTACT_EMAIL = "hello@bridgeway.example";

/* PLACEHOLDER: replace before launch. Shown on the contact page, the footer, the menu and the closing call to action. */
export const CONTACT_PHONE = "+00 000 000 0000";
export const PHONE_HREF = `tel:${CONTACT_PHONE.replace(/[^+\d]/g, "")}`;
export const CONTACT_ADDRESS = "Office address, City, Postcode";
export const CONTACT_HOURS = "Monday to Friday, 9:00 to 18:00";
/* PLACEHOLDER: the person who answers enquiries, shown on the contact page. */
export const CONTACT_PERSON = "Firstname Lastname, lead consultant";
