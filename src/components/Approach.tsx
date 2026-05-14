"use client";

import { motion } from "framer-motion";
import { approachData } from "@/data/approach.data";

export default function Approach() {
  return (
    <section className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:col-span-5 relative aspect-[4/5] md:sticky md:top-28"
          >
            <img
              src={approachData.image}
              alt={approachData.imageAlt}
              className="w-full h-full object-cover grayscale-[10%]"
            />
          </motion.div>

          <div className="md:col-span-6 md:col-start-7">
            <div className="eyebrow mb-6">{approachData.eyebrow}</div>
            <h2 className="font-serif font-light text-5xl md:text-6xl leading-[1.05] tracking-tight mb-8">
              {approachData.title}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mb-14">
              {approachData.description}
            </p>

            <div className="space-y-px bg-border">
              {approachData.pillars.map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="bg-background py-8 grid grid-cols-12 gap-6 items-start"
                >
                  <div className="col-span-2 eyebrow text-[10px] pt-1">{p.label}</div>
                  <div className="col-span-10">
                    <h3 className="font-serif text-2xl mb-2">{p.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
