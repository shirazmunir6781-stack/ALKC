export type SiteStats = {
  label: string;
  value: string;
};

export type SiteConfig = {
  name: string;
  tagline: string;
  owner: {
    name: string;
    title: string;
    note: string;
  };
  location: {
    addressLine: string;
    cityCountry: string;
  };
  contact: {
    phones: string[];
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    mapsUrl: string;
    hours: string;
  };
  stats: SiteStats[];
  seo: {
    defaultDescription: string;
    defaultOgImage: string;
  };
};

export const site: SiteConfig = {
  name: "Al Khazna Carpentry (ALKC)",
  tagline: "Built to outlast us.",
  owner: {
    name: "Nazir Ahmed",
    title: "Founder",
    note: "Owner note to be provided.",
  },
  location: {
    addressLine: "M-9, Plot 118, Musaffah Industrial Area",
    cityCountry: "Abu Dhabi, UAE",
  },
  contact: {
    phones: ["+971 2 555 3404", "+971 50 443 4538"],
    email: "alkc.uae@gmail.com",
    instagramHandle: "@alkc.ae",
    instagramUrl: "https://instagram.com/alkc.ae",
    whatsappDisplay: "+971 56 934 5911",
    whatsappUrl: "https://wa.me/971569345911",
    mapsUrl: "https://maps.app.goo.gl/oeoMwxs6VaLG2SS1A",
    hours: "6:30–12:30 & 3:00–7:00 PM",
  },
  stats: [
    { value: "35+", label: "Years Since 1990" },
    { value: "400+", label: "Projects" },
    { value: "18", label: "Expert Craftsmen" },
    { value: "8,400", label: "Sq.ft Workshop" },
  ],
  seo: {
    defaultDescription:
      "Al Khazna Carpentry, UAE's trusted carpentry workshop since 1990. Custom wooden doors, pergolas, kitchen cabinets, wardrobes and more across Abu Dhabi, Dubai, and the UAE.",
    defaultOgImage: "/images/hero/alkc-abu-dhabi-custom-carpentry-hero-01.webp",
  },
};
