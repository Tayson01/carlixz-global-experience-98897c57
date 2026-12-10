import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Images, Star } from "lucide-react";
import { COPY } from "@/lib/content";
import { PATHS, type Lang } from "@/lib/i18n";
import { BOOKING_REVIEW } from "@/lib/site";
import { BookingLink } from "@/components/haus/ui";
import { cn } from "@/lib/utils";

const JUMPS = [["erleben", "spaces"], ["ausstattung", "amenities"], ["reiseinfo", "guide"], ["umgebung", "area"], ["buchen", "booking"], ["fragen", "faq"], ["kontakt", "contact"]] as const;

/** Mobile-only sticky chips that follow the visitor's position; scrolling stays native. */
export function MobileJump({ lang }: { lang: Lang }) {
  const q = COPY[lang].quick;
  const [active, setActive] = useState<string>("");
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    for (const [id] of JUMPS) { const el = document.getElementById(id); if (el) io.observe(el); }
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const chip = bar.current?.querySelector<HTMLElement>(`[data-jump="${active}"]`);
    const row = bar.current;
    if (chip && row) row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);
  return (
    <nav aria-label={q.label} className="mobile-jump lg:hidden">
      <div ref={bar} className="mobile-jump-row container-page">
        {JUMPS.map(([id, key]) => <a key={id} href={`#${id}`} data-jump={id} aria-current={active === id ? "true" : undefined} className={cn("mobile-jump-chip", active === id && "is-active")}>{q[key]}</a>)}
      </div>
    </nav>
  );
}

/** Booking dock that tucks away while scrolling down and returns on pause or scroll up. */
export function SmartDock({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY, timer = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last + 6 && y > 400) setHidden(true); else if (y < last - 6) setHidden(false);
      last = y;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setHidden(false), 650);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.clearTimeout(timer); };
  }, []);
  return (
    <nav aria-label={c.booking.label} data-hidden={hidden ? "true" : "false"} className="mobile-booking-dock smart-dock fixed inset-x-3 bottom-[max(.75rem,env(safe-area-inset-bottom))] z-40 grid grid-cols-[auto_auto_1fr] items-center gap-2 p-2 lg:hidden">
      <Link to={PATHS.gallery[lang]} className="dock-icon grid size-12 place-items-center text-primary" aria-label={c.nav.gallery}><Images className="size-5" /></Link>
      <span className="dock-score grid h-12 place-items-center px-3 text-xs font-semibold" aria-label={`${BOOKING_REVIEW.score} / 10 Booking.com`}><span className="flex items-center gap-1"><Star aria-hidden className="size-3.5 fill-current text-accent" />{new Intl.NumberFormat(lang, { minimumFractionDigits: 1 }).format(BOOKING_REVIEW.score)}</span></span>
      <BookingLink lang={lang} className="w-full">{c.cta.availability}<ArrowUpRight className="size-4" /></BookingLink>
    </nav>
  );
}
