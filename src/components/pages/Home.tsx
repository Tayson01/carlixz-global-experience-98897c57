import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, Star } from "lucide-react";
import { COPY } from "@/lib/content";
import { type Lang } from "@/lib/i18n";
import { BOOKING_REVIEW, PROPERTY } from "@/lib/site";
import { photo } from "@/lib/gallery";
import { MobileJump, SmartDock } from "./HomeMobile";
import { PageLayout } from "@/components/haus/Layout";
import { Amenities, BookingBand, ContactShowcase } from "@/components/haus/blocks";
import { BookingLink, btn, Photo, SectionHead } from "@/components/haus/ui";
import { StayGuide, NearbyPlaces } from "./StayExperience";
import { StayExperience } from "./StayExperience";
import { FaqExplorer } from "./FaqExplorer";
import { BookingSearch } from "./BookingSearch";
import { AboutStage } from "./AboutStage";

export function HomePage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const b = c.boutique;
  return (
    <PageLayout lang={lang} page="home">
        <section className="hospitality-hero relative isolate flex items-center overflow-hidden text-primary-foreground">
          <div className="hero-photo-wrap photo-depth absolute inset-0 -z-30"><Photo img={photo("house-01")} alt={c.hero.imgAlt} sizes="100vw" eager className="hero-photo" /></div>
          <div className="hero-shade absolute inset-0 -z-20" />
          <div className="hero-light absolute inset-0 -z-10" aria-hidden="true"><span /><span /><span /></div>
          <div className="hero-grain grain absolute inset-0 -z-10" aria-hidden="true" />
          <div className="hero-monogram absolute -right-8 top-24 -z-10 hidden select-none font-serif italic xl:block" aria-hidden="true">S</div>
          <div className="hero-side-note absolute right-5 top-1/2 hidden -translate-y-1/2 items-center gap-4 xl:flex" aria-hidden="true"><span>Carla Maria S Hause</span><i /></div>
          <div className="hero-layout container-page relative grid w-full gap-8 pb-12 pt-20 sm:pb-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,.65fr)] lg:items-center lg:gap-16 lg:pb-20">
            <div className="hero-copy max-w-4xl">
              <p className="hero-eyebrow mb-7 flex items-center gap-3 text-[0.62rem] uppercase tracking-[.24em] text-primary-foreground/85 sm:text-xs"><span aria-hidden className="hero-eyebrow-line" />{c.hero.eyebrow}</p>
              <h1 className="hero-heading hero-brand-signature">
                <span className="hero-kicker mb-5 font-sans text-xs font-medium leading-relaxed tracking-wide sm:text-sm">{b.h1}</span>
                {b.poem.split("\n").map((line, lineIndex) => <span className="hero-title-line" key={line}>{line.split(" ").map((word, wordIndex) => <span className="hero-word-mask" key={`${word}-${wordIndex}`}><span className="hero-word" style={{ animationDelay: `${250 + (lineIndex * 2 + wordIndex) * 100}ms` }}>{word}</span></span>)}</span>)}
              </h1>
              <p className="hero-intro mt-7 max-w-xl text-sm leading-[1.9] text-primary-foreground/85 sm:text-base">{b.intro}</p>
              <div className="hero-actions mt-8 flex flex-wrap gap-3"><BookingLink lang={lang} variant="light" className="hero-book-button">{c.cta.book}<ArrowUpRight className="size-4" /></BookingLink><a href="#unterkunft" className={btn("ghost-light", "md") + " hero-discover-button"}>{b.discover}<ArrowRight className="size-4" /></a></div>
            </div>
            <aside className="hero-stay-card w-full max-w-sm justify-self-end">
              <div className="hero-card-glow" aria-hidden="true" />
              <div className="hero-card-top"><p className="flex items-center gap-2 text-[.62rem] uppercase tracking-[.22em] text-primary-foreground/75"><MapPin aria-hidden className="size-3.5" />{c.avail.heroKicker}</p><span className="hero-live-mark" aria-hidden="true"><i /></span></div>
              <div className="hero-review mt-5 flex items-center gap-5 border-b border-primary-foreground/20 pb-5">
                <div className="hero-score-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" /><circle className="hero-score-progress" cx="50" cy="50" r="45" pathLength="100" /></svg><span className="font-serif">{new Intl.NumberFormat(lang, {minimumFractionDigits:1}).format(BOOKING_REVIEW.score)}</span></div>
                <div><span className="hero-stars flex gap-1" aria-hidden="true">{[0,1,2,3,4].map(i => <Star key={i} className="size-3" />)}</span><p className="mt-2 text-xs leading-relaxed text-primary-foreground/85">{b.reviews}<br /><span className="text-primary-foreground/65">{BOOKING_REVIEW.count} {b.reviewCount}</span></p></div>
              </div>
              <dl className="hero-card-rules mt-4 space-y-3 text-sm">{c.booking.rules.slice(0,2).map(r => <div key={r.label} className="flex justify-between gap-4"><dt className="text-primary-foreground/65">{r.label}</dt><dd className="font-medium">{r.value}</dd></div>)}</dl>
              <a href="#unterkunft" aria-label={b.discover} className="hero-scroll-cue mt-6 flex items-center gap-3 text-xs tracking-wide"><span className="grid size-11 place-items-center rounded-full border border-primary-foreground/40"><ArrowDown className="size-4" /></span><span>{PROPERTY.street}</span><ArrowRight className="ml-auto size-4" /></a>
            </aside>
          </div>
        </section>

        <section className="relative z-10">
          <div className="container-page">
            <BookingSearch lang={lang} />
          </div>
        </section>
        <MobileJump lang={lang} />
        <AboutStage lang={lang} />

        <StayExperience lang={lang} />

        <StayGuide lang={lang}>
          <div id="ausstattung" className="amen-block">
            <div className="amen-head reveal">
              <div><p className="eyebrow">{c.amenities.label}</p><h3 className="amen-title">{c.amenities.title.split(" ").slice(0, -2).join(" ")} <em>{c.amenities.title.split(" ").slice(-2).join(" ")}</em></h3></div>
              <p className="amen-count" aria-hidden><b>{c.amenities.items.length}</b><span>{c.amenities.label}</span></p>
            </div>
            <Amenities lang={lang} />
          </div>
        </StayGuide>
        <NearbyPlaces lang={lang} />
        <BookingBand lang={lang} />
        <FaqExplorer lang={lang} />
        <ContactShowcase lang={lang} />
        <SmartDock lang={lang} />
    </PageLayout>
  );
}
