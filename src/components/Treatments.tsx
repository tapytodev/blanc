"use client";

import { motion } from "framer-motion";
import { treatmentsData } from "@/data/treatments.data";

export default function Treatments() {
  return (
    <section id="treatments" className="py-24 md:py-36 bg-muted/40 border-y border-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16 md:mb-24">
          <div className="md:col-span-4">
            <div className="eyebrow mb-6">{treatmentsData.eyebrow}</div>
            <h2 className="font-serif font-light text-5xl md:text-6xl leading-[1.05] tracking-tight">
              {treatmentsData.title}
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex items-end">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {treatmentsData.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
          {treatmentsData.items.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.05 }}
              className="border-r border-b border-border p-8 md:p-10 bg-background hover:bg-accent/30 transition-colors group"
            >
              <div className="eyebrow text-[10px] mb-8">{item.number}</div>
              <h3 className="font-serif text-2xl md:text-[26px] leading-tight mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
              <div className="mt-8 h-px w-8 bg-foreground/30 group-hover:w-16 group-hover:bg-secondary transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
