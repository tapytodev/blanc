export const contactData = {
  eyebrow: "İletişim",
  title: "Bizi ziyaret edin.",
  description:
    "Nişantaşı'nın merkezinde, sessiz bir sokakta. Randevu için WhatsApp en hızlı yöntemdir.",
  blocks: [
    {
      label: "Adres",
      lines: ["Teşvikiye Caddesi No:45", "Nişantaşı / İstanbul"],
    },
    {
      label: "Telefon · WhatsApp",
      lines: ["0555 333 00 33"],
      href: "tel:+905553330033",
    },
    {
      label: "E-posta",
      lines: ["info@blancdental.com"],
      href: "mailto:info@blancdental.com",
    },
    {
      label: "Instagram",
      lines: ["@blancdental"],
      href: "https://instagram.com/blancdental",
    },
  ],
  partners: {
    eyebrow: "Anlaşmalı kurumlar",
    title: "Ödeme ve sigorta",
    items: [
      "Tüm kredi kartları",
      "Bireysel taksit seçenekleri",
      "Allianz Sigorta",
      "Anadolu Sigorta",
      "AXA Sigorta",
      "Mapfre Sigorta",
    ],
  },
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.123!2d28.989!3d41.049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDAyJzU2LjQiTiAyOMKwNTknMjAuNCJF!5e0!3m2!1str!2str!4v1700000000000",
} as const;
