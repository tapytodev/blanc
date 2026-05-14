export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: {
    email?: string;
    telephone?: string;
    address?: string;
  };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: {
    handle?: string;
    card?: 'summary' | 'summary_large_image';
  };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Blanc Dental',
  title: 'Blanc Dental — Nişantaşı Boutique Diş Kliniği',
  titleTemplate: '%s · Blanc Dental',
  description:
    'Nişantaşı\'nda lüks boutique diş kliniği. Estetik diş hekimliği, gülüş tasarımı, implant ve zirkonyum uygulamalarında zarif sonuçlar.',
  keywords: [
    'estetik diş hekimliği',
    'gülüş tasarımı',
    'implant nişantaşı',
    'zirkonyum kaplama',
    'lamine veneer',
    'diş beyazlatma',
    'boutique diş kliniği',
    'nişantaşı diş hekimi',
  ],
  siteUrl: 'https://blanc-dental.tapy.dev',
  locale: 'tr_TR',
  author: 'Blanc Dental',
  themeColor: '#ffffff',
  twitter: {
    card: 'summary_large_image',
  },
  organization: {
    name: 'Blanc Dental',
    logo: '/icon',
    description: 'Nişantaşı boutique diş kliniği — estetik diş hekimliği ve gülüş tasarımı.',
    sameAs: ['https://instagram.com/blancdental'],
    contact: {
      email: 'info@blancdental.com',
      telephone: '+905553330033',
      address: 'Teşvikiye Caddesi No:45, Nişantaşı / İstanbul',
    },
  },
  routes: ['/', '/hakkimizda', '/iletisim'],
};
