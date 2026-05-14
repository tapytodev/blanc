"use client";

import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsappFab from "@/components/WhatsappFab";
import { contactData } from "@/data/contact.data";
import { siteData } from "@/data/site.data";

export default function IletisimPage() {
  const waHref = `https://wa.me/${siteData.whatsapp.phone}?text=${encodeURIComponent(
    siteData.whatsapp.message
  )}`;

  return (
    <>
      <Nav />
      <main>
        <section className="pt-32 md:pt-40 pb-16 md:pb-20">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="eyebrow mb-10">{contactData.eyebrow}</div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="md:col-span-7 font-serif font-light text-6xl md:text-8xl leading-[0.95] tracking-tight"
              >
                {contactData.title}
              </motion.h1>
              <p className="md:col-span-4 md:col-start-9 text-base md:text-lg text-muted-foreground leading-relaxed">
                {contactData.description}
              </p>
            </div>
          </div>
        </section>

        {/* WhatsApp big CTA */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-foreground bg-foreground text-background hover:bg-secondary hover:text-foreground hover:border-secondary transition-colors group"
            >
              <div className="px-8 md:px-14 py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-2">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div className="md:col-span-7">
                  <div className="eyebrow opacity-70 mb-3">En hızlı yöntem</div>
                  <div className="font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight">
                    Randevu için yazın.
                  </div>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <div className="font-serif text-2xl md:text-3xl">
                    {siteData.whatsapp.display}
                  </div>
                  <div className="eyebrow opacity-70 mt-2">WhatsApp →</div>
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* Contact blocks */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-border border border-border">
              {contactData.blocks.map((b) => {
                const inner = (
                  <div className="bg-background p-8 md:p-10 h-full hover:bg-muted transition-colors">
                    <div className="eyebrow mb-5">{b.label}</div>
                    <div className="font-serif text-xl md:text-2xl leading-snug">
                      {b.lines.map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                    </div>
                  </div>
                );
                return b.href ? (
                  <a key={b.label} href={b.href} target={b.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div key={b.label}>{inner}</div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Hours */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-4">
                <div className="eyebrow mb-5">Çalışma saatleri</div>
                <h3 className="font-serif font-light text-4xl md:text-5xl tracking-tight">
                  Sessiz randevular.
                </h3>
              </div>
              <div className="md:col-span-7 md:col-start-6 border-t border-border">
                {siteData.hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between py-5 border-b border-border"
                  >
                    <span className="font-serif text-xl md:text-2xl">{h.day}</span>
                    <span className="text-sm md:text-base text-muted-foreground tracking-wide">
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="aspect-[21/9] border border-border overflow-hidden bg-muted">
              <iframe
                src={contactData.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="pb-24 md:pb-36">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-4">
                <div className="eyebrow mb-5">{contactData.partners.eyebrow}</div>
                <h3 className="font-serif font-light text-4xl md:text-5xl tracking-tight">
                  {contactData.partners.title}
                </h3>
              </div>
              <div className="md:col-span-7 md:col-start-6 grid grid-cols-2 gap-px bg-border border border-border">
                {contactData.partners.items.map((p) => (
                  <div
                    key={p}
                    className="bg-background px-6 py-8 text-sm tracking-wide hover:bg-muted transition-colors"
                  >
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsappFab />
    </>
  );
}
