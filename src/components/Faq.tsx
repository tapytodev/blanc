"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqData } from "@/data/faq.data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-4">
            <div className="eyebrow mb-6">{faqData.eyebrow}</div>
            <h2 className="font-serif font-light text-5xl md:text-6xl leading-[1.05] tracking-tight">
              {faqData.title}
            </h2>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="border-t border-border">
              {faqData.items.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={i} className="border-b border-border">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full py-6 md:py-7 flex items-start justify-between gap-6 text-left group"
                    >
                      <span className="font-serif text-xl md:text-2xl pr-4 leading-snug">
                        {item.q}
                      </span>
                      <span className="mt-1.5 shrink-0 text-foreground/60 group-hover:text-foreground transition-colors">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-7 pr-12 text-sm md:text-base text-muted-foreground leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
