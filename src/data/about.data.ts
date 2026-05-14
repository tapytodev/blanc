export const aboutData = {
  hero: {
    eyebrow: "Hakkımızda",
    title: "Sessizliğin",
    titleAccent: "estetiği.",
    description:
      "Blanc Dental, Nişantaşı'nın merkezinde, klinik mükemmeliyetini boutique bir misafirperverlikle birleştirir.",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?w=1200&q=85",
  },
  philosophy: {
    eyebrow: "Felsefe",
    title: "Az, ama doğru.",
    body: [
      "Her hasta için ayrı zaman ayırırız. Hızlı ve seri üretim değil; düşünülmüş, ölçülmüş, kişiye özel sonuçlar üretiriz.",
      "İyi diş hekimliğinin görünmez olduğuna inanırız. Müdahalemiz fark edilmemeli, sonuç ise yalnızca daha iyi bir versiyonunuz olmalı.",
    ],
  },
  team: {
    eyebrow: "Kadromuz",
    title: "Doktor ve uzman kadro",
    members: [
      {
        name: "Dr. Selin Aksoy",
        role: "Kurucu · Estetik Diş Hekimi",
        bio: "İstanbul Üniversitesi, 18 yıllık deneyim. Lamine ve gülüş tasarımı.",
        photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=85",
      },
      {
        name: "Dr. Mert Kaya",
        role: "İmplantoloji & Cerrahi",
        bio: "ITI sertifikalı implantolog. Minimal invaziv cerrahi yaklaşımı.",
        photo: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=600&q=85",
      },
      {
        name: "Dr. Ayşe Demir",
        role: "Ortodonti Uzmanı",
        bio: "Şeffaf plak ve dijital ortodonti üzerine uzmanlık.",
        photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=85",
      },
      {
        name: "Dr. Cem Yıldız",
        role: "Endodonti & Genel Tedavi",
        bio: "Mikroskobik kanal tedavisi ve restoratif diş hekimliği.",
        photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=85",
      },
    ],
  },
  facility: {
    eyebrow: "Mekan",
    title: "Cihaz ve teknoloji",
    description:
      "Dijital iz alma, CBCT, CAD/CAM ve özel sterilizasyon ünitesi — tüm donanım yerinde.",
    images: [
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=900&q=85",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&q=85",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=900&q=85",
    ],
  },
  sterilization: {
    eyebrow: "Hijyen protokolü",
    title: "Şeffaf, eksiksiz, izlenebilir.",
    items: [
      {
        title: "Otoklav sterilizasyon",
        description: "Class B otoklav cihazları, her hasta için tek kullanımlık paketleme.",
      },
      {
        title: "Yüzey dezenfeksiyonu",
        description: "Hasta odası her seans öncesi hastane standardında dezenfekte edilir.",
      },
      {
        title: "Hava filtrasyonu",
        description: "HEPA filtreli hava sirkülasyonu ve aerosol kontrol sistemleri.",
      },
      {
        title: "İzlenebilirlik",
        description: "Her sterilizasyon döngüsü kayıt altına alınır, hasta dosyasına eklenir.",
      },
    ],
  },
} as const;
