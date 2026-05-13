export const site = {
  name: "Go Ride",
  legalName: "Go Ride Private Hire Rental",
  tagline: "Go further with Go Ride",
  description:
    "Private hire car rental for taxi drivers across the UK. Insurance, maintenance and 24/7 breakdown cover included. Any council plated. From £200/week.",
  url: "https://goridenw.co.uk",
  ogImage: "/og/opengraph.svg",

  contact: {
    phone: "+447704828327",
    phoneDisplay: "07704 828327",
    whatsapp: "447704828327",
    email: "Info@goridenw.co.uk",
  },

  address: {
    line1: "Rochdale",
    region: "Greater Manchester",
    country: "United Kingdom",
    countryCode: "GB",
  },

  hours: [
    { day: "Mon – Fri", time: "08:00 – 20:00" },
    { day: "Saturday", time: "09:00 – 18:00" },
    { day: "Sunday", time: "By appointment" },
  ],

  social: {
    instagram: "#",
    facebook: "#",
    tiktok: "#",
  },

  stats: {
    yearsOperating: 6,
    carsInFleet: 45,
    councilsCovered: 30,
    driversServed: 500,
  },
} as const;

export type SiteConfig = typeof site;

export const navItems = [
  { label: "Fleet", href: "/fleet" },
  { label: "Pricing", href: "/pricing" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact", href: "/contact" },
] as const;

export const whatsappLink = (message?: string) => {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const telLink = `tel:${site.contact.phone}`;
export const mailtoLink = `mailto:${site.contact.email}`;
