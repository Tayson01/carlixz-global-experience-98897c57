import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, ChevronDown, Check, ChevronRight, MapPin, Navigation, Clock, Star } from "lucide-react";
import { COPY } from "@/lib/content";
import { PATHS, type Lang, type PageKey } from "@/lib/i18n";
import { BOOKING_REVIEW, FULL_ADDRESS, MAPS_URL, PROPERTY } from "@/lib/site";
import { BookingLink } from "./ui";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { HomeMotion } from "@/components/pages/HomeMotion";

const NAV = ["rooms", "gallery", "location", "faq", "contact"] as const;

function Wordmark({ lang, light }: { lang: Lang; light?: boolean | undefined }) {
  return (
    <Link to={PATHS.home[lang]} aria-label="Carla Maria S Hause" className={cn("wordmark flex flex-col items-center text-center leading-none", light ? "text-primary-foreground" : "text-foreground")}>
      <span className="font-serif text-[1.45rem] tracking-tight sm:text-[1.9rem]">Carla Maria <span className={cn("italic", light ? "text-sand" : "text-accent")}>S</span> Hause</span>
      <span className="wordmark-sub mt-1.5 flex items-center gap-2 text-[.52rem] uppercase tracking-[.32em] opacity-75 sm:text-[.58rem]"><span aria-hidden className="h-px w-5 bg-current" />{COPY[lang].wordmarkSub}<span aria-hidden className="h-px w-5 bg-current" /></span>
    </Link>
  );
}

/** SVG flags: emoji flags render as plain letters on Windows. */
function Flag({ lang, className }: { lang: Lang; className?: string }) {
  return <svg aria-hidden viewBox="0 0 60 40" className={cn("flag-icon shrink-0", className)}>
    {lang === "de" && <><rect width="60" height="13.34" y="0" fill="#000" /><rect width="60" height="13.33" y="13.33" fill="#DD0000" /><rect width="60" height="13.34" y="26.66" fill="#FFCE00" /></>}
    {lang === "ro" && <><rect width="20" height="40" x="0" fill="#002B7F" /><rect width="20" height="40" x="20" fill="#FCD116" /><rect width="20" height="40" x="40" fill="#CE1126" /></>}
    {lang === "en" && <><rect width="60" height="40" fill="#012169" /><path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" /><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3" /><path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="12" /><path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="7" /></>}
  </svg>;
}
function LangSwitch({ lang, page }: { lang: Lang; page: PageKey; light?: boolean | undefined }) {
  const c = COPY[lang];
  return <DropdownMenu><DropdownMenuTrigger asChild><button type="button" aria-label={c.nav.langLabel} className="language-trigger group flex min-h-11 items-center gap-2 border border-border/70 bg-card/55 px-3 text-foreground transition-colors hover:border-accent hover:bg-card sm:gap-3 sm:px-4"><Flag lang={lang} className="h-4 w-6" /><span className="hidden text-xs font-medium sm:block">{c.langName}</span><ChevronDown aria-hidden className="size-3.5 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" /></button></DropdownMenuTrigger><DropdownMenuContent align="end" sideOffset={12} className="language-menu w-64 rounded-md border-border bg-background p-2 text-foreground shadow-xl"><DropdownMenuLabel className="border-b px-3 pb-3 pt-2 text-[.6rem] font-medium uppercase tracking-[.18em] text-muted-foreground">{c.nav.langLabel}</DropdownMenuLabel>{(["de","en","ro"] as const).map(l => <DropdownMenuItem key={l} asChild className="mt-1 min-h-14 cursor-pointer rounded-sm px-3 focus:bg-secondary focus:text-foreground"><Link to={PATHS[page][l]} hrefLang={l} lang={l} aria-label={COPY[l].langName} aria-current={l===lang ? "true" : undefined} className="flex items-center gap-3"><Flag lang={l} className="h-6 w-9" /><span className="flex-1"><span className="block font-serif text-lg leading-tight">{COPY[l].langName}</span><span className="text-[.6rem] uppercase tracking-widest text-muted-foreground">{l === "de" ? "Deutschland" : l === "en" ? "United Kingdom" : "România"}</span></span>{l===lang && <Check aria-hidden className="size-4 text-primary" />}</Link></DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>;
}

export function Header({ lang, page, overlay }: { lang: Lang; page: PageKey; overlay?: boolean | undefined }) {
  const c = COPY[lang];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const light = Boolean(overlay && !scrolled && !open);
  return (
    <header data-overlay={light ? "true" : "false"} data-scrolled={scrolled ? "true" : "false"} className={cn("hospitality-header z-40 w-full", overlay ? "fixed inset-x-0 top-0" : "sticky top-0")}>
      <div className="header-grid container-page grid min-h-20 grid-cols-[1fr_auto_1fr] items-center gap-3 py-3">
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? c.nav.close : c.nav.menu} className="menu-toggle grid size-11 place-items-center rounded-full xl:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <nav aria-label={c.nav.menu} className="header-nav hidden items-center gap-6 xl:flex">
            <Link to={PATHS.home[lang]} hash="unterkunft" activeOptions={{ includeHash: true }}>{c.boutique.house}</Link>
            <Link to={PATHS.rooms[lang]} activeProps={{ "aria-current": "page" }}>{c.nav.rooms}</Link>
            <Link to={PATHS.home[lang]} hash="ausstattung" activeOptions={{ includeHash: true }}>{c.boutique.amenities}</Link>
            <Link to={PATHS.gallery[lang]} activeProps={{ "aria-current": "page" }}>{c.nav.gallery}</Link>
          </nav>
        </div>
        <Wordmark lang={lang} light={light} />
        <div className="flex items-center justify-end gap-3 sm:gap-5">
          <nav aria-label={c.nav.contact} className="header-nav hidden items-center gap-5 xl:flex">
            {(["location", "faq", "contact"] as const).map(k => <Link key={k} to={PATHS[k][lang]} activeProps={{ "aria-current": "page" }}>{c.nav[k]}</Link>)}
          </nav>
          <LangSwitch lang={lang} page={page} light={light} />
          <BookingLink lang={lang} size="sm" variant="primary" className="hidden whitespace-nowrap sm:inline-flex">{c.cta.book}</BookingLink>
        </div>
      </div>
        <div id="mobile-nav" inert={!open} aria-hidden={!open} data-open={open ? "true" : "false"} className="mobile-nav-panel bg-background xl:hidden">
          <div className="min-h-0 overflow-hidden">
          <nav className="container-page flex flex-col py-4">
            <Link to={PATHS.home[lang]} hash="unterkunft" onClick={() => setOpen(false)} className="border-b py-4 font-serif text-2xl">{c.boutique.house}</Link><Link to={PATHS.home[lang]} hash="ausstattung" onClick={() => setOpen(false)} className="border-b py-4 font-serif text-2xl">{c.boutique.amenities}</Link>
            {(["home", ...NAV] as const).map((k) => (
              <Link key={k} to={PATHS[k][lang]} onClick={() => setOpen(false)} className="border-b py-4 font-serif text-2xl last:border-0">
                {c.nav[k]}
              </Link>
            ))}
            <BookingLink lang={lang} className="mt-4">{c.cta.book}</BookingLink>
          </nav>
          </div>
        </div>
    </header>
  );
}

const PLACES = ["Gammertingen", "Schwäbische Alb", "Sigmaringen", "Burg Hohenzollern", "Schloss Ehrenfels", "Lauchert-Tal"];

export function Footer({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const score = String(BOOKING_REVIEW.score).replace(".", lang === "en" ? "." : ",");
  return (
    <footer className="site-footer relative isolate overflow-hidden">
      <div aria-hidden className="footer-grid" />
      <div aria-hidden className="footer-seam"><span /></div>
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.25fr_.9fr_1.1fr_1.05fr] lg:gap-10">
        <div className="reveal">
          <Wordmark lang={lang} light />
          <p className="mt-6 max-w-xs text-sm leading-relaxed opacity-75">{c.footer.tagline} <strong className="font-semibold opacity-100">{c.footer.signoff}</strong></p>
          <p className="footer-status mt-6"><span aria-hidden className="footer-dot" />{c.footer.openNow}</p>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="footer-addr mt-5"><MapPin aria-hidden className="size-4 shrink-0 text-sand" />{FULL_ADDRESS}</a>
        </div>
        <div className="reveal">
          <p className="footer-head">{c.footer.explore}</p>
          <ul className="mt-5 space-y-3 text-[.95rem]">
            {NAV.map((k) => <li key={k}><Link to={PATHS[k][lang]} className="footer-link"><ChevronRight aria-hidden className="size-3.5 text-sand" />{c.nav[k]}</Link></li>)}
          </ul>
        </div>
        <div className="reveal">
          <p className="footer-head">{c.footer.around}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {PLACES.map((p) => <li key={p}><Link to={PATHS.location[lang]} className="footer-tag">{p}</Link></li>)}
          </ul>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <Link to={PATHS.gallery[lang]} className="footer-strong">{c.nav.gallery}</Link>
            <Link to={PATHS.faq[lang]} className="footer-strong">{c.nav.faq}</Link>
            <Link to={PATHS.imprint[lang]} className="footer-strong">{c.footer.imprint}</Link>
            <Link to={PATHS.privacy[lang]} className="footer-strong">{c.footer.privacy}</Link>
          </div>
        </div>
        <div className="reveal">
          <p className="footer-head">{c.footer.contact}</p>
          <BookingLink lang={lang} className="footer-cta mt-5 w-full justify-center">{c.cta.bookingCom}</BookingLink>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="footer-ghost mt-3"><Navigation aria-hidden className="size-4 text-sand" />{c.footer.route}</a>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="footer-row"><dt><Clock aria-hidden className="size-3.5 text-sand" />Check-in</dt><dd>{PROPERTY.checkInFrom} – {PROPERTY.checkInUntil}</dd></div>
            <div className="footer-row"><dt><Clock aria-hidden className="size-3.5 text-sand" />Check-out</dt><dd>{PROPERTY.checkOutUntil}</dd></div>
            <div className="footer-row"><dt><Star aria-hidden className="size-3.5 text-sand" />Booking.com</dt><dd>{score} / 10</dd></div>
          </dl>
          <Link to={PATHS.contact[lang]} className="footer-strong mt-4 inline-flex items-center gap-1 text-sm font-semibold">{c.nav.contact} <span aria-hidden>→</span></Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6 text-xs opacity-70">
          <p>© {new Date().getFullYear()} {PROPERTY.name}. {c.footer.rights}</p>
          <p className="hidden sm:block">{c.hero.eyebrow}</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} className="footer-top" aria-label={c.footer.top}><span aria-hidden>↑</span></button>
        </div>
      </div>
    </footer>
  );
}

export function PageLayout({ lang, page, children, overlayHeader }: { lang: Lang; page: PageKey; children: ReactNode; overlayHeader?: boolean | undefined }) {
  return (
    <div lang={lang} className="hospitality-site relative flex min-h-screen flex-col overflow-x-clip">
      <Header lang={lang} page={page} overlay={overlayHeader ?? page === "home"} />
      <main className="flex-1"><HomeMotion key={`${page}-${lang}`}><div className="page-arrival">{children}</div></HomeMotion></main>
      <div className={page === "home" ? "pb-24 bg-[oklch(0.2_0.012_150)] lg:pb-0" : undefined}><Footer lang={lang} /></div>
    </div>
  );
}

/** Calm title band that opens every inner page, with breadcrumb. */
export function PageIntro({ lang, title, intro, crumb }: { lang: Lang; title: string; intro: string; crumb: string }) {
  return (
    <section className="relative overflow-hidden border-b bg-secondary/50 text-foreground">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-accent/10 blur-3xl" />
      <div className="container-page relative py-16 sm:py-24">
        <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-muted-foreground">
          <Link to={PATHS.home[lang]} className="hover:text-foreground">{COPY[lang].nav.home}</Link>
          <span aria-hidden className="mx-2">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="animate-rise mt-6 max-w-4xl text-5xl leading-[1.02] sm:text-7xl">{title}</h1>
        <p className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground [animation-delay:150ms]">{intro}</p>
      </div>
    </section>
  );
}
