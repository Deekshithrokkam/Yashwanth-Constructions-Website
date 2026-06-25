export const siteConfig = {
  name: "Yashwanth Constructions",
  tagline: "Your Vision, Our Construction",
  shortName: "Yashwanth",
  description:
    "Yashwanth Constructions is a premier construction and infrastructure company in Hyderabad, delivering residential, commercial, and industrial projects with precision, quality, and on-time handover.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.yashwanthconstructions.com",
  phone: "+91 79974 81651",
  phoneRaw: "+917997481651",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917997481651",
  email: "info@yashwanthconstructions.com",
  address: {
    line1: "12-1-79/501, Anandi Enclave",
    line2: "Bandlaguda Road, Shravani Sri",
    city: "Hyderabad",
    district: "Rangareddy",
    state: "Telangana",
    pincode: "500068",
    country: "India",
    full: "12-1-79/501, Anandi Enclave, Bandlaguda Road, Shravani Sri, Hyderabad, Rangareddy, Telangana, 500068",
  },
  geo: {
    lat: 17.339,
    lng: 78.398,
  },
  hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
  social: {
    facebook: "https://facebook.com/yashwanthconstructions",
    instagram: "https://instagram.com/yashwanthconstructions",
    linkedin: "https://linkedin.com/company/yashwanthconstructions",
    youtube: "https://youtube.com/@yashwanthconstructions",
  },
  founded: 2009,
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];
