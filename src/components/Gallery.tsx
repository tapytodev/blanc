"use client";

import { motion } from "framer-motion";
import { galleryData } from "@/data/gallery.data";

export default function Gallery() {
  return (
    <section className="py-24 md:py-36 bg-muted/40 border-y border-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-16 md:mb-20">
          <div className="eyebrow mb-6">{galleryData.eyebrow}</div>
          <h2 className="font-serif font-light text-5xl md:text-6xl leading-[1.05] tracking-tight mb-6">
            {galleryData.title}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            {galleryData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {galleryData.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-background border border-border">
                <img
                  src={item.before}
                  alt={`${item.title} öncesi`}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0"
                />
                <img
                  src={item.after}
                  alt={`${item.title} sonrası`}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="eyebrow text-[10px] bg-background/90 backdrop-blur px-3 py-1.5 group-hover:opacity-0 transition-opacity">
                    Öncesi
                  </span>
                  <span className="eyebrow text-[10px] bg-foreground text-background px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    Sonrası
                  </span>
                </div>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-border pt-4">
                <h3 className="font-serif text-xl">{item.title}</h3>
                <span className="eyebrow text-[10px]">{item.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-xs text-muted-foreground text-center">
          Hover edin · Üzerine gelince sonuç görüntülenir.
        </p>
      </div>
    </section>
  );
}
