import Link from "next/link";
import { footerData } from "@/data/footer.data";
import { siteData } from "@/data/site.data";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-20 md:pt-28 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 pb-16 md:pb-24 border-b border-background/15">
          <div className="md:col-span-5">
            <div className="font-serif text-4xl md:text-5xl mb-3">{footerData.brand}</div>
            <div className="eyebrow text-background/60">{footerData.tagline}</div>
            <p className="mt-8 text-sm text-background/70 max-w-sm leading-relaxed">
              {siteData.contact.address}
            </p>
          </div>

          {footerData.columns.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <div className="eyebrow text-background/60 mb-5">{col.title}</div>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-background/85 hover:text-background transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-background/55">
          <div>© {new Date().getFullYear()} {footerData.brand}. Tüm hakları saklıdır.</div>
          <div className="opacity-60">
            Powered by{" "}
            <a
              href="https://tapy.to"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              tapy.to
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
