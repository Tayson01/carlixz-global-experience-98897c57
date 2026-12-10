import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BedDouble, CalendarCheck, Car, Home as HomeIcon, KeyRound, LayoutGrid, MessageCircle, Plus, type LucideIcon } from "lucide-react";
import { COPY } from "@/lib/content";
import { PATHS, type Lang } from "@/lib/i18n";
import { PROPERTY } from "@/lib/site";
import { BookingLink } from "@/components/haus/ui";

export type Cat = "booking" | "arrival" | "house" | "travel" | "rules";
/** Category per FAQ index; the items keep the same order in every language. */
export const CAT_OF: Cat[] = ["booking", "arrival", "arrival", "arrival", "arrival", "house", "house", "house", "travel", "travel", "rules", "rules", "house", "house", "travel", "house", "booking", "booking"];
export const STEP = 6;
export const ICON: Record<Cat, LucideIcon> = { booking: CalendarCheck, arrival: KeyRound, house: BedDouble, travel: Car, rules: HomeIcon };

/** Speedline-style FAQ: category chips, two columns of cards, first answer open, help bar. */
export function FaqExplorer({ lang }: { lang: Lang }) {
  const c = COPY[lang]; const f = c.faq;
  const [cat, setCat] = useState<Cat | "all">("all");
  const [open, setOpen] = useState<number | null>(0);
  const [shown, setShown] = useState(STEP);
  const items = f.items.map((it, i) => ({ ...it, i, cat: CAT_OF[i] ?? "house" })).filter(it => cat === "all" || it.cat === cat);
  const all = items.length; const visible = items.slice(0, shown);
  const half = Math.ceil(visible.length / 2);
  const cols = [visible.slice(0, half), visible.slice(half)];
  const count = (k: Cat) => f.items.filter((_, i) => CAT_OF[i] === k).length;
  return (
    <section id="fragen" className="editorial-section">
      <div className="container-page">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow mx-auto">{f.label}</p>
          <h2 className="editorial-title mt-5">{f.askA} <em className="text-accent">{f.askB}</em></h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">{c.stayGuide.intro}</p>
        </div>
        <div role="group" aria-label={f.label} className="faq-chips reveal mt-9 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center">
          {(["all", "booking", "arrival", "house", "travel", "rules"] as const).map(k => { const Icon = k === "all" ? LayoutGrid : ICON[k]; return (
            <button key={k} type="button" aria-pressed={cat === k} onClick={() => { setCat(k); setOpen(null); setShown(STEP); }} className="faq-chip"><Icon className="size-3.5" />{f.cats[k]}<span className="faq-chip-n">{k === "all" ? f.items.length : count(k)}</span></button>
          ); })}
        </div>
        <div key={cat} className="faq-grid mt-8 grid items-start gap-3 lg:grid-cols-2 lg:gap-4">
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
        <div className="faq-help reveal mt-8 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div className="min-w-0"><p className="contact-label !text-accent">Check-in {PROPERTY.checkInFrom} – {PROPERTY.checkInUntil}</p><p className="mt-1 text-sm"><b>{f.notFound}</b> <span className="text-muted-foreground">{f.notFoundText}</span></p></div>
          <div className="flex flex-wrap gap-3"><BookingLink lang={lang} size="sm"><MessageCircle className="size-4" />Booking.com</BookingLink><Link to={PATHS.faq[lang]} className="faq-chip !py-2.5">{f.more}<ArrowRight className="size-4" /></Link></div>
        </div>
      </div>
    </section>
  );
}
