import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Clock, LayoutGrid, MessageCircle, Moon, Plus, Search, Wifi, X, type LucideIcon } from "lucide-react";
import { COPY } from "@/lib/content";
import { PATHS, type Lang } from "@/lib/i18n";
import { PROPERTY } from "@/lib/site";
import { BookingLink } from "@/components/haus/ui";
import { CAT_OF, ICON, STEP, type Cat } from "./FaqExplorer";

const LOCALE: Record<Lang, string> = { de: "de-DE", en: "en-GB", ro: "ro-RO" };
const norm = (s: string, lang: Lang) => s.toLocaleLowerCase(LOCALE[lang]).trim();

/** Full FAQ page: quick facts, live search, category chips, two card columns, help band. */
export function FaqCenter({ lang }: { lang: Lang }) {
  const c = COPY[lang]; const f = c.faq;
  const [cat, setCat] = useState<Cat | "all">("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(0);
  const [shown, setShown] = useState(STEP);
  const box = useRef<HTMLInputElement | null>(null);

  /* "/" focuses the search, Escape clears it while the field has the focus. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t?.tagName === "INPUT" || t?.tagName === "TEXTAREA";
      if (e.key === "/" && !typing) { e.preventDefault(); box.current?.focus(); }
      if (e.key === "Escape" && typing && t === box.current) { setQ(""); setShown(STEP); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const needle = norm(q, lang);
  const searched = useMemo(() => f.items
    .map((it, i) => ({ ...it, i, cat: CAT_OF[i] ?? "house" as Cat }))
    .filter(it => !needle || norm(`${it.q} ${it.a} ${f.cats[it.cat]}`, lang).includes(needle)), [f, needle, lang]);
  const items = searched.filter(it => cat === "all" || it.cat === cat);
  const all = items.length; const visible = items.slice(0, shown);
  const half = Math.ceil(visible.length / 2);
  const cols = [visible.slice(0, half), visible.slice(half)];
  const count = (k: Cat) => searched.filter(it => it.cat === k).length;
  const reset = () => { setOpen(null); setShown(STEP); };

  const facts: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: CalendarCheck, label: c.contact.checkIn, value: `${PROPERTY.checkInFrom} – ${PROPERTY.checkInUntil}` },
    { icon: Clock, label: c.contact.checkOut, value: `${f.factsUntil} ${PROPERTY.checkOutUntil}` },
    { icon: Moon, label: c.contact.quiet, value: `${PROPERTY.quietFrom} – ${PROPERTY.quietUntil}` },
    { icon: Wifi, label: c.amenities.items[0]?.title ?? "", value: f.factsWifiText },
  ];

  return (
    <>
      <section className="faq-section container-page">
        <p className="eyebrow reveal">{f.facts}</p>
        <div className="faq-facts reveal mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="faq-fact">
              <span className="faq-fact-icon"><Icon className="size-[18px]" strokeWidth={1.6} /></span>
              <span className="min-w-0"><span className="faq-x-meta block truncate">{label}</span><span className="mt-1 block font-serif text-[1.35rem] leading-tight">{value}</span></span>
            </div>
          ))}
        </div>
      </section>

      <section id="fragen" className="faq-section">
        <div className="container-page max-w-6xl">
          <div className="faq-bar reveal">
            <div className="faq-search">
              <Search aria-hidden className="size-[18px] shrink-0 text-muted-foreground" />
              <input ref={box} type="search" aria-label={f.search} placeholder={f.searchPh} value={q}
                onChange={e => { setQ(e.target.value); reset(); }} className="min-w-0 flex-1 bg-transparent text-[.95rem] outline-none placeholder:text-muted-foreground/70" />
              {q && <button type="button" onClick={() => { setQ(""); reset(); box.current?.focus(); }} className="faq-search-clear"><X aria-hidden className="size-4" />{f.clear}</button>}
            </div>
            <p role="status" aria-live="polite" className="faq-count">{(all === 1 ? f.resultsOne : f.resultsMany).replace("{n}", String(all))}</p>
          </div>

          <div role="group" aria-label={f.label} className="faq-chips reveal mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center">
            {(["all", "booking", "arrival", "house", "travel", "rules"] as const).map(k => { const Icon = k === "all" ? LayoutGrid : ICON[k]; return (
              <button key={k} type="button" aria-pressed={cat === k} onClick={() => { setCat(k); reset(); }} className="faq-chip"><Icon className="size-3.5" />{f.cats[k]}<span className="faq-chip-n">{k === "all" ? searched.length : count(k)}</span></button>
            ); })}
          </div>

          {all === 0 ? (
            <div className="faq-empty reveal">
              <span className="faq-fact-icon"><Search className="size-[18px]" strokeWidth={1.6} /></span>
              <p className="mt-4 font-serif text-2xl">{f.noResults}</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{f.noResultsText}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => { setQ(""); setCat("all"); reset(); }} className="faq-more"><X className="size-4" />{f.clear}</button>
                <BookingLink lang={lang} size="sm"><MessageCircle className="size-4" />Booking.com</BookingLink>
              </div>
            </div>
          ) : (
            <>
              <div key={`${cat}-${needle}`} className="faq-grid mt-6 grid items-start gap-3 lg:grid-cols-2 lg:gap-4">
                {cols.map((col, ci) => <div key={ci} className="grid gap-3 lg:gap-4">{col.map(it => { const Icon = ICON[it.cat]; const isOpen = open === it.i; return (
                  <div key={it.i} className="faq-x" data-open={isOpen || undefined}>
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : it.i)} className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 text-left">
                      <span className="faq-x-icon"><Icon className="size-[18px]" strokeWidth={1.6} /></span>
                      <span className="min-w-0"><span className="faq-x-meta"><em>{String(it.i + 1).padStart(2, "0")}</em>{f.cats[it.cat]}</span><span className="mt-0.5 block font-semibold leading-snug">{it.q}</span></span>
                      <span aria-hidden className="faq-x-plus">+</span>
                    </button>
                    <div className="faq-x-body"><div className="overflow-hidden"><p className="mt-4 border-t pt-4 text-sm leading-relaxed text-muted-foreground">{it.a}</p>{it.cat === "booking" && <div className="mt-4"><BookingLink lang={lang} size="sm">{c.cta.availability}</BookingLink></div>}</div></div>
                  </div>
                ); })}</div>)}
              </div>
              {all > STEP && <div className="mt-6 flex justify-center">{all > shown
                ? <button type="button" onClick={() => setShown(n => n + STEP)} className="faq-more"><Plus className="size-4" />{f.showMore}<span className="faq-chip-n">{Math.min(shown, all)}/{all}</span></button>
                : <button type="button" onClick={() => { setShown(STEP); setOpen(null); document.getElementById("fragen")?.scrollIntoView({ block: "start" }); }} className="faq-more faq-less"><Plus className="size-4 rotate-45" />{f.showLess}</button>}</div>}
            </>
          )}

          <div className="faq-help reveal mt-8 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div className="min-w-0"><p className="contact-label !text-accent">Check-in {PROPERTY.checkInFrom} – {PROPERTY.checkInUntil}</p><p className="mt-1 text-sm"><b>{f.notFound}</b> <span className="text-muted-foreground">{f.notFoundText}</span></p></div>
            <div className="flex flex-wrap gap-3"><BookingLink lang={lang} size="sm"><MessageCircle className="size-4" />Booking.com</BookingLink><Link to={PATHS.contact[lang]} className="faq-chip !py-2.5">{c.nav.contact}<ArrowRight className="size-4" /></Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
