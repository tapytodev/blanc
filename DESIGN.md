---
version: 1
name: Blanc Dental
description: Lüks, minimal boutique diş kliniği — saf beyaz, nane yeşili tek aksan, ince serif + light sans tipografi.
colors:
  primary: "#0a0a0a"
  secondary: "#A8C8B8"
  tertiary: "#E8F0EC"
  neutral: "#737373"
  surface: "#FFFFFF"
  surface-muted: "#F7F7F5"
  on-surface: "#0a0a0a"
  on-surface-muted: "#737373"
  outline: "#E5E5E2"
  error: "#B23A3A"
typography:
  display-lg:
    family: "Cormorant Garamond"
    weight: 300
    size: "72px"
    line-height: "1.05"
    letter-spacing: "-0.02em"
  headline-lg:
    family: "Cormorant Garamond"
    weight: 300
    size: "48px"
    line-height: "1.1"
    letter-spacing: "-0.01em"
  headline-md:
    family: "Cormorant Garamond"
    weight: 400
    size: "32px"
    line-height: "1.2"
  body-lg:
    family: "Inter"
    weight: 300
    size: "18px"
    line-height: "1.6"
  body-md:
    family: "Inter"
    weight: 300
    size: "15px"
    line-height: "1.6"
  label-md:
    family: "Inter"
    weight: 400
    size: "12px"
    line-height: "1.4"
    letter-spacing: "0.18em"
rounded:
  sm: "2px"
  md: "4px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
---

## Overview

Blanc Dental, Nişantaşı'nda lüks bir boutique diş kliniğidir. Tasarım dili; estetik dermatoloji ve butik otellerin sessiz lüksünden beslenir — diş kliniği klişelerinden (mavi gradient, gülen ağız, diş ikonu) bilinçli kaçınır. Saf beyaz zemin, bol beyaz boşluk, ince siyah çizgiler ve dokunaklı tek bir nane yeşili aksan.

## Colors

- **Primary**: `{colors.primary}` — saf grafit, başlık ve düğme metni
- **Secondary**: `{colors.secondary}` — soft nane yeşili, tek aksan (line, badge, hover)
- **Tertiary**: `{colors.tertiary}` — çok açık nane, ince zemin yıkamaları
- **Surface**: `{colors.surface}` — sayfa zemini (saf beyaz)
- **Surface-muted**: `{colors.surface-muted}` — bölüm ayrımı için kırık beyaz
- **Outline**: `{colors.outline}` — 1px hairline çizgiler (kart, ayırıcı)
- **On-surface-muted**: `{colors.on-surface-muted}` — uppercase etiket, açıklama metni

Asla canlı mavi/teal kullanma. Aksan yüzeyin %5'ini geçmez.

## Typography

- **Display & Headlines**: Cormorant Garamond — light (300/400), zarif serif. Hero ve bölüm başlıkları.
- **Body & UI**: Inter — light (300). Tüm gövde metni ve butonlar.
- **Labels**: Inter 400 + `letter-spacing: 0.18em` + `uppercase` — bölüm üst etiketleri, kategori chip'leri.

## Layout

- Maks içerik genişliği: 1280px, geniş yan boşluk (lg: 96px).
- Yatay/dikey ince siyah hairline rail'ler (1px, `{colors.outline}`).
- Hero: editörlük tarzı — oversized serif başlık + sağda mimari klinik fotoğrafı (split). Merkezi stack YOK.
- Bölümler arası dikey ritm: 96-128px nefes.
- Görseller: 4:5 veya 3:4 portre — mimari/uzaktan, soğuk ışık.

## Elevation & Depth

- **Shadow kullanma.** Derinlik 1px hairline border (`{colors.outline}`) ve `bg-surface-muted` wash ile kurulur.
- Hover: opacity-80 veya alt çizgi ince animasyonu — translate/scale YOK.

## Shapes

- Köşeler neredeyse keskin: `{rounded.sm}` (2px) buton/kart için, `{rounded.full}` sadece WhatsApp FAB ve avatar için.
- Çizgi ağırlığı: 1px (asla daha kalın).

## Do's and Don'ts

**Do**

- Bol beyaz boşluk, ince serif başlık, light sans gövde
- Tek aksan rengi (nane), kullanımı ölçülü
- Mimari, soğuk, uzaktan fotoğraf seçimi
- Sol alt sabit yuvarlak WhatsApp FAB (her sayfada)

**Don't**

- Mavi gradient, diş ikonu, gülen ağız close-up
- Drop shadow, glow, neon, parlak renkler
- Bold sans-serif başlık, abartılı animasyon
- Birden fazla aksan rengi
