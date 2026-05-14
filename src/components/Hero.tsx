"use client";

import { motion } from "framer-motion";
import { heroData } from "@/data/hero.data";
import { siteData } from "@/data/site.data";

export default function Hero() {
  const waHref = `https://wa.me/${siteData.whatsapp.phone}?text=${encodeURIComponent(
    siteData.whatsapp.message
  )}`;

  return (
    <section className="relative pt-32 md:pt-36 pb-20 md:pb-28 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end">
          {/* Left — text block */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <div className="eyebrow mb-8 md:mb-12">{heroData.eyebrow}</div>
            <h1 className="font-serif font-light text-[12vw] md:text-[8.5vw] lg:text-[7.5rem] leading-[0.95] tracking-tight">
              {heroData.title}
              <br />
              <span className="italic">{heroData.titleAccent}</span>
            </h1>

            <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <p className="md:col-span-7 text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
                {heroData.subtitle}
              </p>
              <div className="md:col-span-5 flex flex-col gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 px-6 py-4 bg-foreground text-background hover:bg-foreground/90 transition-colors group"
                >
                  <span className="text-[12px] tracking-[0.2em] uppercase">
                    WhatsApp ile randevu
                  </span>
                  <span className="text-lg">→</span>
                </a>
                <a
                  href={heroData.secondary.href}
                  className="inline-flex items-center justify-between gap-4 px-6 py-4 border border-foreground/20 hover:border-foreground transition-colors"
                >
                  <span className="text-[12px] tracking-[0.2em] uppercase">
                    {heroData.secondary.label}
                  </span>
                  <span className="text-lg">↓</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right — image */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.2 }}
            className="md:col-span-5 relative aspect-[3/4] md:aspect-[4/5]"
          >
            <img
              src={heroData.image}
              alt={heroData.imageAlt}
              className="w-full h-full object-cover grayscale-[15%]"
            />
            <div className="absolute -bottom-px -right-px bg-background border-t border-l border-border px-5 py-3 hidden md:block">
              <div className="eyebrow text-[10px]">{siteData.tagline}</div>
            </div>
          </motion.div>
        </div>

        {/* meta strip */}
        <div className="mt-20 md:mt-28 border-t border-border pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-secondary" />
            <span className="eyebrow">Şu an açık · randevu alıyoruz</span>
          </div>
          <div className="flex gap-10">
            {heroData.meta.map((m) => (
              <div key={m.label}>
                <div className="eyebrow text-[10px]">{m.label}</div>
                <div className="text-sm mt-1">{m.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
