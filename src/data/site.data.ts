export const siteData = {
  brand: "Blanc Dental",
  tagline: "Boutique Dental Studio",
  whatsapp: {
    phone: "905553330033",
    display: "0555 333 00 33",
    message: "Merhaba, Blanc Dental'den randevu almak istiyorum.",
    label: "Randevu için yazın",
  },
  contact: {
    phone: "0555 333 00 33",
    email: "info@blancdental.com",
    address: "Teşvikiye Caddesi No:45, Nişantaşı / İstanbul",
    instagram: "@blancdental",
    instagramUrl: "https://instagram.com/blancdental",
  },
  hours: [
    { day: "Pazartesi — Cuma", time: "09:00 — 19:00" },
    { day: "Cumartesi", time: "10:00 — 16:00" },
    { day: "Pazar", time: "Kapalı" },
  ],
} as const;
