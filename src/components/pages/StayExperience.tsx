import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bath, Car, Check, MapPin, Plane, ReceiptText, Users, Utensils } from "lucide-react";
import { COPY } from "@/lib/content";
import { PATHS, type Lang } from "@/lib/i18n";
import { photo } from "@/lib/gallery";
import { BookingLink, Photo, SectionHead, btn } from "@/components/haus/ui";

/** Homepage spaces: sibling of the "Das Gästehaus" bento (dark signature card, tilt tiles) with a revealing photo; user-selected, no timers. */
export function StayExperience({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const items = c.experience.items;
  const n = items.length;
  const [active, setActive] = useState(0);
  const item = items[active] ?? items[0]!;
  const next = items[(active + 1) % n]!;
  const go = (d: number) => setActive(a => (a + d + n) % n);
  const touchX = useRef<number | null>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = bentoRef.current;
    if (!el || typeof IntersectionObserver === "undefined") { setLive(true); return; }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); setLive(true); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const glow = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-glow]");
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`); el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--rx", `${(y / r.height - 0.5) * -9}deg`); el.style.setProperty("--ry", `${(x / r.width - 0.5) * 9}deg`);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };
  const words = c.experience.title.replace("\n", " ").split(" ");
  const titleA = words.slice(0, -3).join(" ");
  const titleB = words.slice(-3).join(" ");

  return (
    <section className="editorial-section relative" id="erleben">
      <div className="container-page">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow mx-auto">{c.experience.label}</p>
          <h2 className="editorial-title mt-5">{titleA} <em className="text-accent">{titleB}</em></h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{c.experience.intro}</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.1fr] lg:gap-5" onKeyDown={onKey}>
          <div className="contact-card reveal order-1 p-3 sm:p-4 lg:order-2">
            <div className="si-frame"
              onTouchStart={e => { touchX.current = e.touches[0]?.clientX ?? null; }}
              onTouchEnd={e => { const x = e.changedTouches[0]?.clientX; if (touchX.current !== null && x !== undefined && Math.abs(x - touchX.current) > 40) go(x < touchX.current ? 1 : -1); touchX.current = null; }}>
              {items.map((entry, i) => (
                <div key={entry.id} className="si-layer" data-on={i === active ? "true" : "false"} aria-hidden={i !== active}>
                  <Photo img={photo(entry.photo)} alt={entry.subtitle} sizes="(min-width: 1024px) 50vw, 100vw" />
                </div>
              ))}
              <div aria-hidden className="si-shade" />
              <button type="button" className="si-peek" onClick={() => go(1)} aria-label={next.subtitle}>
                <span key={`pk-${active}`} className="si-peek-img"><Photo img={photo(next.photo)} alt="" sizes="120px" /></span>
                <span className="si-peek-text"><span>0{((active + 1) % n) + 1}</span>{next.subtitle}</span>
                <ArrowRight aria-hidden className="size-4 shrink-0" />
              </button>
              <div aria-hidden className="si-caption">
                <span key={`cap-${active}`} className="si-caption-name">{item.subtitle}</span>
                <span className="si-count"><b key={`c-${active}`}>0{active + 1}</b> / 0{n}</span>
              </div>
              <div aria-hidden className="si-progress" style={{ "--p": (active + 1) / n } as CSSProperties}><span /></div>
            </div>
          </div>

          <div ref={bentoRef} data-live={live} onPointerMove={glow} className="about-bento order-2 grid content-start gap-4 lg:order-1 lg:gap-5">
            <div className="about-sig si-sig reveal p-6 sm:p-8" data-glow aria-live="polite">
              <span className="about-sig-glow" aria-hidden />
              <span className="about-sig-spot" aria-hidden />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="about-sig-label"><span className="about-sig-dot" aria-hidden />0{active + 1} · {item.subtitle}</p>
                <div className="flex gap-2">
                  <button type="button" className="si-arrow" aria-label="←" onClick={() => go(-1)}><ArrowLeft className="size-4" /></button>
                  <button type="button" className="si-arrow" aria-label="→" onClick={() => go(1)}><ArrowRight className="size-4" /></button>
                </div>
              </div>
              <div key={item.id}>
                <h3 className="si-sig-title mt-6">{item.title.split(" ").map((w, i) => <span key={i} className="si-word"><span style={{ "--i": i } as CSSProperties}>{w}</span></span>)}</h3>
                <p className="about-sig-quote si-sig-text mt-4">{item.text.split(" ").map((w, i) => <span key={i} className="about-sig-word" style={{ animationDelay: `${200 + i * 22}ms` }}>{w} </span>)}</p>
                <div className="about-sig-langs mt-7 flex flex-wrap items-center justify-between gap-4 pt-5">
                  <ul className="flex flex-wrap gap-2">{item.tags.map((tag, t) => <li key={tag} className="about-sig-chip si-chip" style={{ "--i": t } as CSSProperties}><Check aria-hidden className="mr-1 inline size-3" />{tag}</li>)}</ul>
                  <Link to={PATHS.gallery[lang]} search={{ k: item.id }} className="about-sig-more">
                    {c.experience.explore}<span className="about-sig-more-icon" aria-hidden><ArrowUpRight className="size-4" /></span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-4 lg:gap-5" role="group" aria-label={c.experience.label}>
              {items.map((entry, i) => (
                <button key={entry.id} type="button" data-glow data-n={`0${i + 1}`} aria-pressed={i === active} onClick={() => setActive(i)}
                  className={`about-stat si-tile reveal p-3 text-left sm:p-4${i === active ? " is-score" : ""}`}>
                  <span className="si-tile-img"><Photo img={photo(entry.photo)} alt="" sizes="80px" /></span>
                  <span className="about-stat-label mt-3">{entry.subtitle}</span>
                  <span className="si-tile-bar" aria-hidden><span /></span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const GUIDE_ICONS = { bath: Bath, parking: Car, plane: Plane, family: Users, food: Utensils, receipt: ReceiptText };
const GUIDE_PHOTOS = { bath: "bath-04", parking: "house-01", plane: "garden-07", family: "rooms-14", food: "kitchen-01", receipt: "lounge-13" };

/** Interactive guest guide: every chapter is user-selected, never auto-rotated. */
export function StayGuide({ lang, children }: { lang: Lang; children?: ReactNode }) {
  const c = COPY[lang];
  const [active, setActive] = useState(0);
  const activeCard = c.stayGuide.cards[active] ?? c.stayGuide.cards[0]!;
  const activeKey = activeCard.icon as keyof typeof GUIDE_ICONS;
  const ActiveIcon = GUIDE_ICONS[activeKey] ?? Check;
  return (
    <section id="reiseinfo" className="stay-guide-stage editorial-section relative isolate overflow-hidden">
      <div aria-hidden className="stay-guide-ambient"><span /><span /><span /></div>
      <div className="container-page">
        <div className="reveal"><SectionHead label={c.stayGuide.label} title={c.stayGuide.title} center><p>{c.stayGuide.intro}</p></SectionHead></div>
        <div className="stay-guide-shell mt-12">
          <div className="stay-guide-visual reveal">
            <div className="stay-guide-visual-photo photo-depth" data-speed="0.45">
              <Photo key={activeKey} img={photo(GUIDE_PHOTOS[activeKey] ?? "house-01")} alt={activeCard.title} sizes="(min-width: 1024px) 44vw, 100vw" className="stay-guide-photo-enter" />
            </div>
            <div aria-hidden className="stay-guide-visual-shade" />
            <div aria-hidden className="stay-guide-scan" />
            <div className="stay-guide-visual-top">
              <span>Carla Maria S Hause</span>
              <span className="stay-guide-counter">0{active + 1} <i>/</i> 0{c.stayGuide.cards.length}</span>
            </div>
            <div aria-hidden className="stay-guide-hero-icon" key={`icon-${activeKey}`}>
              <span className="stay-guide-icon-orbit" /><span className="stay-guide-icon-orbit" />
              <span className="stay-guide-icon-core"><ActiveIcon strokeWidth={1.25} /></span>
            </div>
            <div className="stay-guide-visual-copy" key={`copy-${activeKey}`} aria-live="polite">
              <p>{c.stayGuide.photoNote}</p>
              <h3>{activeCard.title}</h3>
              <div className="stay-guide-progress" aria-hidden><span style={{ width: `${((active + 1) / c.stayGuide.cards.length) * 100}%` }} /></div>
            </div>
          </div>
          <div className="stay-guide-list" role="group" aria-label={c.stayGuide.label}>
            {c.stayGuide.cards.map((card, i) => {
              const key = card.icon as keyof typeof GUIDE_ICONS;
              const Icon = GUIDE_ICONS[key] ?? Check;
              return (
                <button
                  key={card.icon}
                  type="button"
                  className="stay-guide-card reveal"
                  data-active={i === active ? "true" : "false"}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onPointerEnter={() => setActive(i)}
                >
                  <span className="stay-guide-card-top">
                    <span className="stay-guide-card-icon"><Icon strokeWidth={1.5} /></span>
                    <span className="stay-guide-card-number">0{i + 1}</span>
                  </span>
                  <span className="stay-guide-card-title">{card.title}</span>
                  <span className="stay-guide-card-text">{card.text}</span>
                  <span className="stay-guide-card-arrow" aria-hidden><ArrowUpRight /></span>
                </button>
              );
            })}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

export function NearbyPlaces({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const items = c.pages.distances.items;
  return (
    <section id="umgebung" className="editorial-section container-page">
      <div className="reveal grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end"><SectionHead label={c.location.label} title={c.boutique.region}><p>{c.location.text}</p></SectionHead><Link to={PATHS.location[lang]} className={btn("outline")}>{c.location.more}<ArrowRight className="size-4" /></Link></div>
      <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="reveal relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden p-7 text-primary-foreground sm:p-10">
          <div className="absolute inset-0 -z-20"><Photo img={photo("garden-01")} alt={c.garden.imgAlt} className="parallax" /></div>
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-overlay/90 via-overlay/35 to-transparent" />
          <MapPin className="size-8 text-primary-foreground" /><p className="mt-5 eyebrow !text-primary-foreground">Schwäbische Alb</p><h3 className="mt-3 text-5xl">Gammertingen.</h3><p className="mt-4 text-sm">{c.stayGuide.activities}</p>
        </div>
        <div className="reveal border-y py-7 sm:py-10 lg:pl-10">
          <p className="eyebrow">{c.pages.distances.title}</p>
          <dl className="mt-5 divide-y">{items.filter((_, i) => [0,1,2,6].includes(i)).map(([name, distance]) => <div key={name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5"><dt className="text-sm">{name}</dt><dd className="font-display text-4xl text-primary">{distance}</dd></div>)}</dl>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{c.stayGuide.nearbyNote}</p><p className="mt-6 text-xs font-medium">{c.boutique.official}</p><div className="mt-3 flex flex-wrap gap-x-5 gap-y-3 text-xs underline underline-offset-4"><a href="https://www.gammertingen.de/" target="_blank" rel="noopener noreferrer">Gammertingen</a><a href="https://www.laucherttal.de/" target="_blank" rel="noopener noreferrer">Laucherttal</a><a href="https://www.schwaebischealb.de/" target="_blank" rel="noopener noreferrer">Schwäbische Alb</a></div>
        </div>
      </div>
    </section>
  );
}

