"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsappFab from "@/components/WhatsappFab";
import { aboutData } from "@/data/about.data";

export default function HakkimizdaPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="pt-32 md:pt-40 pb-20 md:pb-28">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="eyebrow mb-10">{aboutData.hero.eyebrow}</div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="md:col-span-7 font-serif font-light text-6xl md:text-8xl leading-[0.95] tracking-tight"
              >
                {aboutData.hero.title}
                <br />
                <span className="italic">{aboutData.hero.titleAccent}</span>
              </motion.h1>
              <p className="md:col-span-4 md:col-start-9 text-base md:text-lg text-muted-foreground leading-relaxed">
                {aboutData.hero.description}
              </p>
            </div>
            <div className="mt-16 md:mt-24 aspect-[21/9] overflow-hidden">
              <img
                src={aboutData.hero.image}
                alt="Klinik"
                className="w-full h-full object-cover grayscale-[10%]"
              />
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-24 md:py-32 bg-muted">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-4">
                <div className="eyebrow mb-6">{aboutData.philosophy.eyebrow}</div>
                <h2 className="font-serif font-light text-5xl md:text-6xl leading-[1.05] tracking-tight">
                  {aboutData.philosophy.title}
                </h2>
              </div>
              <div className="md:col-span-7 md:col-start-6 space-y-6">
                {aboutData.philosophy.body.map((p, i) => (
                  <p key={i} className="text-lg md:text-xl leading-relaxed text-foreground/85">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 md:py-32">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="mb-16">
              <div className="eyebrow mb-5">{aboutData.team.eyebrow}</div>
              <h2 className="font-serif font-light text-5xl md:text-6xl tracking-tight">
                {aboutData.team.title}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {aboutData.team.members.map((m) => (
                <div key={m.name}>
                  <div className="aspect-[3/4] overflow-hidden bg-muted mb-5">
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  <div className="font-serif text-2xl leading-snug">{m.name}</div>
                  <div className="eyebrow mt-2">{m.role}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                    {m.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Facility */}
        <section className="py-24 md:py-32 bg-foreground text-background">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-16">
              <div className="md:col-span-5">
                <div className="eyebrow text-background/60 mb-5">
                  {aboutData.facility.eyebrow}
                </div>
                <h2 className="font-serif font-light text-5xl md:text-6xl tracking-tight">
                  {aboutData.facility.title}
                </h2>
              </div>
              <p className="md:col-span-5 md:col-start-8 self-end text-base text-background/75 leading-relaxed">
                {aboutData.facility.description}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {aboutData.facility.images.map((src, i) => (
                <div key={i} className="aspect-[4/5] overflow-hidden">
                  <img src={src} alt="" className="w-full h-full object-cover grayscale-[20%]" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sterilization */}
        <section className="py-24 md:py-32">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-4">
                <div className="eyebrow mb-5">{aboutData.sterilization.eyebrow}</div>
                <h2 className="font-serif font-light text-4xl md:text-5xl leading-[1.05] tracking-tight">
                  {aboutData.sterilization.title}
                </h2>
              </div>
              <div className="md:col-span-7 md:col-start-6 border-t border-border">
                {aboutData.sterilization.items.map((it, i) => (
                  <div key={i} className="border-b border-border py-7 grid grid-cols-12 gap-4">
                    <div className="col-span-1 eyebrow text-[10px] pt-1">
                      0{i + 1}
                    </div>
                    <div className="col-span-11">
                      <div className="font-serif text-2xl mb-2">{it.title}</div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {it.description}
                      </p>
                    </div>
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
