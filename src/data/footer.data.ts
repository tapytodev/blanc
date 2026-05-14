export const footerData = {
  brand: "Blanc Dental",
  tagline: "Boutique Dental Studio · Nişantaşı",
  columns: [
    {
      title: "Klinik",
      links: [
        { label: "Anasayfa", href: "/" },
        { label: "Hakkımızda", href: "/hakkimizda" },
        { label: "İletişim", href: "/iletisim" },
      ],
    },
    {
      title: "Hizmetler",
      links: [
        { label: "Estetik Diş Hekimliği", href: "/#treatments" },
        { label: "Gülüş Tasarımı", href: "/#treatments" },
        { label: "İmplant", href: "/#treatments" },
        { label: "Zirkonyum", href: "/#treatments" },
      ],
    },
    {
      title: "İletişim",
      links: [
        { label: "0555 333 00 33", href: "tel:+905553330033" },
        { label: "info@blancdental.com", href: "mailto:info@blancdental.com" },
        { label: "@blancdental", href: "https://instagram.com/blancdental" },
      ],
    },
  ],
} as const;
