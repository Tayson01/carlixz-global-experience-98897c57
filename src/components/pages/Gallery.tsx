import { Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { COPY } from "@/lib/content";
import { PATHS, type Lang } from "@/lib/i18n";
import { GALLERY, GALLERY_CATS, type GalleryCat, type GalleryPhoto } from "@/lib/gallery";
import { PageIntro, PageLayout } from "@/components/haus/Layout";
import { BookingBand } from "@/components/haus/blocks";
import { cn } from "@/lib/utils";

export const gallerySearch = (s: Record<string, unknown>): { k?: string } => (typeof s["k"] === "string" ? { k: s["k"] } : {});

const isCat = (v: unknown): v is GalleryCat => GALLERY_CATS.includes(v as GalleryCat);

export function GalleryPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const g = c.pages.gallery;
  const navigate = useNavigate();
  const [cat, setCat] = useState<GalleryCat | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  // Category lives in the URL (?k=rooms) so a filtered view can be shared.
  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("k");
    setCat(isCat(k) ? k : null);
  }, []);

  const choose = (k: GalleryCat | null) => {
    setCat(k);
    void navigate({ to: PATHS.gallery[lang], search: k ? { k } : {}, replace: true, resetScroll: false });
  };

  const list = useMemo(() => (cat ? GALLERY.filter((p) => p.cat === cat) : GALLERY), [cat]);
  const count = (k: GalleryCat) => GALLERY.filter((p) => p.cat === k).length;

  return (
    <PageLayout lang={lang} page="gallery">
      <PageIntro lang={lang} title={g.title} intro={g.intro} crumb={c.nav.gallery} />
      <div className="sticky top-20 z-30 border-b bg-background/95 backdrop-blur">
        <div className="container-page flex gap-2 overflow-x-auto py-4 [scrollbar-width:none]" role="toolbar" aria-label={c.nav.gallery}>
          <Chip active={cat === null} onClick={() => choose(null)} label={g.all} n={GALLERY.length} />
          {GALLERY_CATS.map((k) => (
            <Chip key={k} active={cat === k} onClick={() => choose(k)} label={g.cats[k]} n={count(k)} />
          ))}
        </div>
      </div>
      <section className="container-page py-12 sm:py-16">
        <ul key={cat ?? "all"} className="gallery-editorial gallery-category-arrival columns-2 gap-3 sm:gap-6 md:columns-3 xl:columns-4">
          {list.map((p, i) => (
            <li key={p.id} className="reveal mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden rounded-lg bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                style={{ aspectRatio: `${p.w} / ${p.h}` }}
              >
                <img
                  src={p.sm}
                  alt={`${g.cats[p.cat]} – ${c.pages.gallery.photo} ${i + 1}`}
                  width={p.w}
                  height={p.h}
                  loading={i < 8 ? "eager" : "lazy"}
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-overlay/70 to-transparent px-3 pb-2.5 pt-8 text-left text-xs tracking-wide text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {g.cats[p.cat]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      {open !== null && <Lightbox lang={lang} list={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
      <BookingBand lang={lang} />
    </PageLayout>
  );
}

function Chip({ active, onClick, label, n }: { active: boolean; onClick: () => void; label: string; n: number }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "gallery-chip inline-flex min-h-11 shrink-0 items-center gap-2 px-3 py-2 text-xs tracking-wide transition-colors",
        active ? "border-primary bg-primary text-primary-foreground" : "border-foreground/15 bg-card hover:border-foreground/40",
      )}
    >
      {label}
      <span className={cn("text-xs tabular-nums", active ? "opacity-80" : "text-muted-foreground")}>{n}</span>
    </button>
  );
}

function Lightbox({ lang, list, index, onIndex, onClose }: { lang: Lang; list: GalleryPhoto[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const g = COPY[lang].pages.gallery;
  const p = list[index];
  const [zoomed, setZoomed] = useState(false);
  const [portal, setPortal] = useState<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const go = useCallback((d: number) => onIndex((index + d + list.length) % list.length), [index, list.length, onIndex]);

  useEffect(() => {
    setPortal(document.body);
  }, []);

  useEffect(() => {
    if (!portal) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [portal]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        const controls = [...(dialogRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
        const first = controls[0]; const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    setZoomed(false);
    thumbs.current?.querySelector<HTMLElement>(`[data-i="${index}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [index, portal]);

  if (!p || !portal) return null;
  return createPortal(
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={`${g.photo} ${index + 1} ${g.of} ${list.length}`} className="hospitality-site gallery-lightbox fixed inset-0 z-50 flex flex-col bg-overlay/95 text-primary-foreground animate-fade">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-sm tracking-wide">
          <span className="font-serif text-lg">{g.cats[p.cat]}</span>
          <span className="ml-3 tabular-nums opacity-70">{index + 1} / {list.length}</span>
        </p>
        <div className="flex gap-2"><button type="button" aria-label={zoomed ? COPY[lang].boutique.zoomOut : COPY[lang].boutique.zoom} aria-pressed={zoomed} onClick={() => setZoomed(v => !v)} className="grid size-11 place-items-center rounded-full hover:bg-primary-foreground/10">{zoomed ? <ZoomOut className="size-5" /> : <ZoomIn className="size-5" />}</button><button ref={closeRef} type="button" onClick={onClose} aria-label={g.close} className="grid size-11 place-items-center rounded-full hover:bg-primary-foreground/10">
          <X className="size-6" />
        </button></div>
      </div>
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 sm:px-16"
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        }}
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <div key={p.id} className="lightbox-photo-arrival flex h-full min-h-0 w-full items-center justify-center"><img src={p.lg} alt={`${g.cats[p.cat]} – ${g.photo} ${index + 1}`} width={p.w} height={p.h} className={cn("max-h-full max-w-full select-none object-contain transition-transform duration-500", zoomed && "scale-[1.7]")} draggable={false} /></div>
        <button type="button" onClick={() => go(-1)} aria-label={g.prev} className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-overlay/50 hover:bg-primary-foreground/15 sm:left-4">
          <ChevronLeft className="size-6" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={g.next} className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-overlay/50 hover:bg-primary-foreground/15 sm:right-4">
          <ChevronRight className="size-6" />
        </button>
      </div>
      <div ref={thumbs} className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6">
        {list.map((t, i) => (
          <button key={t.id} data-i={i} type="button" onClick={() => onIndex(i)} aria-label={`${g.photo} ${i + 1}`} aria-current={i === index ? "true" : undefined} className={cn("h-14 w-11 shrink-0 overflow-hidden rounded transition-opacity sm:h-16 sm:w-12", i === index ? "opacity-100 ring-2 ring-sand" : "opacity-45 hover:opacity-80")}>
            <img src={t.sm} alt="" loading="lazy" className="size-full object-cover" />
          </button>
        ))}
      </div>
    </div>, portal
  );
}

/** Curated editorial photo strip; the complete collection remains in the gallery. */
export function GalleryTeaser({ lang }: { lang: Lang }) {
  const c = COPY[lang]; const g = c.pages.gallery;
  const pick = ["rooms-06", "lounge-13", "garden-01", "bath-13"];
  const items = pick.map(id => GALLERY.find(p => p.id === id)).filter((p): p is GalleryPhoto => Boolean(p));
  return <section id="fotos" className="editorial-section border-y bg-secondary/45"><div className="container-page"><div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"><div className="max-w-2xl"><p className="eyebrow">{g.teaserLabel}</p><h2 className="editorial-title mt-5">{c.boutique.gallery}</h2><p className="mt-5 text-sm leading-[1.9] text-muted-foreground sm:text-base">{g.intro}</p></div><Link to={PATHS.gallery[lang]} className="editorial-link">{g.teaserMore}<span className="text-xs text-muted-foreground">{GALLERY.length}</span><span aria-hidden>↗</span></Link></div><div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-width:none] lg:grid lg:grid-cols-[1.1fr_.9fr_1.1fr_.9fr] lg:items-start lg:overflow-visible">{items.map((p,i) => <Link key={p.id} to={PATHS.gallery[lang]} search={{k:p.cat}} className={cn("reveal group w-[76%] shrink-0 snap-center lg:w-auto",i%2===1 && "lg:pt-16")}><div className="editorial-photo aspect-[3/4]"><img src={p.sm} srcSet={`${p.sm} 640w, ${p.lg} 1280w`} sizes="(min-width:1024px) 25vw, 76vw" alt={g.cats[p.cat]} width={p.w} height={p.h} loading="lazy" decoding="async" className="size-full object-cover" /></div><span className="mt-4 flex justify-between border-b pb-4 text-xs"><span>{g.cats[p.cat]}</span><span aria-hidden className="text-accent">0{i+1} ↗</span></span></Link>)}</div></div></section>;
}
