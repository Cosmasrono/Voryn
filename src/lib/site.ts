export const site = {
  name: "Voryn Capital Limited",
  shortName: "Voryn Capital",
  tagline: "Capital for Growth. Credit for Enterprise. Assets for Tomorrow.",
  taglineShort: "Fuel the hustle. Grow the enterprise.",
  description:
    "Voryn Capital delivers fast, responsible working-capital, Chama group finance, and productive asset loans for traders, artisans, farmers, and small businesses - paired with hands-on business advisory.",
  group: "Voryn Group Holdings Limited",
  phone: "+254 722 473 078",
  phoneHref: "+254722473078",
  email: "info@voryncapital.com",
  address: "Taj Tower, Upper Hill, Nairobi",
  hours: "Mon – Sat, 8:00 AM – 5:00 PM",
  mpesa: "M-Pesa",
  socials: {
    facebook: "#",
    instagram: "#",
    twitter: "#",
    linkedin: "#",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Loan Products", href: "/products" },
  { label: "Business Advisory", href: "/advisory" },
  { label: "Asset Management", href: "/asset-management" },
  { label: "Governance", href: "/governance" },
  { label: "Careers", href: "/careers" },
  { label: "News", href: "/news" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: 150, prefix: "KES ", suffix: "K", label: "Productive-asset limit" },
  { value: 24, prefix: "", suffix: "h", label: "Typical disbursement for repeat clients" },
  { value: 6, prefix: "", suffix: "", label: "Tailored loan products at launch" },
  { value: 100, prefix: "", suffix: "%", label: "Disbursed & repaid via M-Pesa" },
];

/**
 * Email addresses by purpose. All mail goes to the one inbox for now; give a
 * department its own address here once that mailbox exists.
 */
export const emails = {
  info: site.email,
  loans: site.email,
  hr: site.email,
  compliance: site.email,
  admin: site.email,
};
