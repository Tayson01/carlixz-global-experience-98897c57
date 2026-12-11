import { useState } from "react";
import { ArrowUpRight, Baby, Bed, BedSingle, CalendarDays, Check, Info, KeyRound, LogIn, LogOut, Moon, PawPrint, Car, CigaretteOff, Clock, Flame, MapPin, MessageCircle, Navigation, Plane, ShieldCheck, Shirt, Sofa, Trees, Utensils, Wifi, X, type LucideIcon } from "lucide-react";
import { COPY } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { BOOKING_REVIEW, BOOKING_URL, FULL_ADDRESS, MAP_EMBED_URL, MAPS_URL, OWNER, PROPERTY } from "@/lib/site";
import { BookingLink, btn, Photo, SectionHead } from "./ui";
import { photo } from "@/lib/gallery";

const ICONS: Record<string, LucideIcon> = { wifi: Wifi, kitchen: Utensils, sofa: Sofa, garden: Trees, grill: Flame, bed: Bed, nosmoke: CigaretteOff, parking: Car, laundry: Shirt, plane: Plane };

/** Amenities bento: every 5th item is a dark feature tile (4-col pattern 2+1+1 / 1+1+2 / 1×4). */
export function Amenities({ lang }: { lang: Lang }) {
  const c = COPY[lang].amenities;
  return <ul className="amen-grid">{c.items.map((a, i) => {
    const Icon = ICONS[a.icon] ?? Bed;
    return (
      <li key={a.title} className={`amen-card reveal${i % 5 === 0 ? " is-feature" : ""}`}>
        <Icon className="amen-ghost" strokeWidth={0.8} aria-hidden />
        <div className="amen-top"><span className="amen-icon"><Icon strokeWidth={1.4} aria-hidden /></span><span className="amen-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span></div>
        <h3>{a.title}</h3>
        <p>{a.text}</p>
        <span className="amen-line" aria-hidden />
      </li>
    );
  })}</ul>;
}

export function HouseRules({ lang }: { lang: Lang }) {
  const c = COPY[lang].booking;
  return (
    <dl className="grid grid-cols-1 divide-y rounded-lg border bg-card sm:grid-cols-2 sm:divide-y-0">
      {c.rules.map((r, i) => (
        <div key={r.label} className={`flex items-baseline justify-between gap-4 px-5 py-4 ${i >= 2 ? "sm:border-t" : ""} ${i % 2 === 1 ? "sm:border-l" : ""}`}>
          <dt className="text-sm text-muted-foreground">{r.label}</dt>
          <dd className="text-right text-sm font-medium">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FaqList({ lang, limit, premium = false }: { lang: Lang; limit?: number; premium?: boolean }) {
  const items = COPY[lang].faq.items.slice(0, limit);
  return (
    <div className="faq-cards grid gap-3">
      {items.map((f, i) => (
        <details key={f.q} className="faq-card group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <span className="flex min-w-0 items-center gap-4"><span aria-hidden className="faq-num">{String(i + 1).padStart(2, "0")}</span><span className={premium ? "text-[.98rem] font-semibold leading-snug" : "font-serif text-xl leading-snug sm:text-[1.4rem]"}>{f.q}</span></span>
            <span aria-hidden className="faq-plus">+</span>
          </summary>
          <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Google map loads only after the visitor agrees (no data goes to Google before the click). */
export function MapEmbed({ lang }: { lang: Lang }) {
  const c = COPY[lang].contact;
  const [on, setOn] = useState(false);
  return (
    <div className="map-frame relative isolate aspect-[4/3] overflow-hidden rounded-lg border bg-sand">
      {on ? (
        <iframe title={`${c.mapTitle}: ${PROPERTY.name}`} src={MAP_EMBED_URL} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center"><div aria-hidden className="absolute inset-0 -z-10"><Photo img={photo("house-01")} alt="" sizes="50vw" className="opacity-30 blur-[2px]" /></div><div aria-hidden className="absolute inset-0 -z-10 bg-background/70" />
          <MapPin className="size-8 text-primary" strokeWidth={1.4} aria-hidden />
          <p className="font-serif text-[1.65rem]">{FULL_ADDRESS}</p>
          <p className="max-w-xs text-xs text-muted-foreground">{c.mapConsent}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setOn(true)} className={btn("outline", "sm")}>{c.mapLoad}</button>
            <a href={MAPS_URL} target="_blank" rel="noopener" className={btn("outline", "sm")}>{COPY[lang].cta.route}</a>
          </div>
        </div>
      )}
    </div>
  );
}

export function ContactDetails({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <div className="space-y-8">
      <div>
        <h3 className="eyebrow">{c.contact.address}</h3>
        <address className="mt-3 font-serif text-[1.65rem] not-italic leading-snug">{PROPERTY.name}<br />{PROPERTY.street}<br />{PROPERTY.postalCode} {PROPERTY.city}</address>
      </div>
      {OWNER.phone && (
        <div><h3 className="eyebrow">{c.contact.phone}</h3><a className="mt-2 block text-lg" href={`tel:${OWNER.phone.replace(/\s/g, "")}`}>{OWNER.phone}</a></div>
      )}
      {OWNER.email && (
        <div><h3 className="eyebrow">{c.contact.email}</h3><a className="mt-2 block text-lg" href={`mailto:${OWNER.email}`}>{OWNER.email}</a></div>
      )}
      <div>
        <h3 className="eyebrow">{c.contact.arrival}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{c.contact.arrivalText}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <BookingLink lang={lang}>{c.cta.bookingCom}</BookingLink>
        <a href={MAPS_URL} target="_blank" rel="noopener" className={btn("outline")}>{c.cta.route}</a>
      </div>
    </div>
  );
}

const RULE_ICONS: LucideIcon[] = [LogIn, LogOut, Moon, PawPrint, CigaretteOff, Baby, BedSingle];
/** Allowed / not allowed badge per rule index (same order as booking.rules in content.ts); null = no badge. */
const RULE_OK: (boolean | null)[] = [null, null, null, false, false, true, false];
const STEP_ICONS: LucideIcon[] = [CalendarDays, ShieldCheck, MessageCircle];

/** Booking stage as a stay pass: split heading, step timeline, dark ticket with arrival/departure route and a photo stub. */
export function BookingBand({ lang }: { lang: Lang }) {
  const c = COPY[lang].booking;
  const cta = COPY[lang].cta;
  const score = new Intl.NumberFormat(lang, { minimumFractionDigits: 1 }).format(BOOKING_REVIEW.score);
  const [inR, outR, ...rest] = c.rules;
  return (
    <section id="buchen" className="booking-stage editorial-section relative isolate overflow-hidden">
      <div aria-hidden className="booking-glow -z-10" />
      <div aria-hidden className="booking-ambient"><span className="booking-orbit booking-orbit-one" /><span className="booking-orbit booking-orbit-two" /><span className="booking-beam" /></div>
      <div className="container-page">
        <div className="pass-head reveal">
          <div className="min-w-0">
            <p className="eyebrow">{c.label}</p>
            <h2 className="editorial-title mt-5">{c.title}</h2>
          </div>
          <div className="pass-head-side">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{c.text}</p>
            <p className="booking-status mt-5"><span aria-hidden />Booking.com · {score} / 10 · {BOOKING_REVIEW.count} {COPY[lang].boutique.reviewCount}</p>
          </div>
        </div>

        <div className="pass-steps-wrap">
          <p className="pass-steps-label">{c.stepsLabel}</p>
          <ol className="pass-steps">
            {c.steps.map((st, i) => {
              const Icon = STEP_ICONS[i] ?? CalendarDays;
              return (
                <li key={st.title} className="pass-step reveal">
                  <span className="pass-step-dot"><Icon className="size-[18px]" strokeWidth={1.6} aria-hidden /></span>
                  <span className="pass-step-num font-serif" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <p className="font-serif text-[1.6rem] leading-tight">{st.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{st.text}</p>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="pass reveal">
          <div className="pass-main">
            <div className="pass-main-top">
              <p className="font-serif">{c.rulesTitle}</p>
              <span><Clock className="size-3.5" strokeWidth={1.6} aria-hidden />{PROPERTY.name}</span>
            </div>
            <div className="pass-route">
              <div className="min-w-0">
                <p className="pass-route-label"><LogIn className="size-3.5" aria-hidden />{inR?.label}</p>
                <p className="pass-time font-serif" aria-hidden>{PROPERTY.checkInFrom}</p>
                <p className="pass-route-value">{inR?.value}</p>
              </div>
              <div className="pass-route-line" aria-hidden><span /><i><Moon className="size-4" strokeWidth={1.6} /></i><span /></div>
              <div className="min-w-0 text-right">
                <p className="pass-route-label justify-end"><LogOut className="size-3.5" aria-hidden />{outR?.label}</p>
                <p className="pass-time font-serif" aria-hidden>{PROPERTY.checkOutUntil}</p>
                <p className="pass-route-value">{outR?.value}</p>
              </div>
            </div>
            <dl className="pass-rules">
              {rest.map((r, i) => {
                const Icon = RULE_ICONS[i + 2] ?? Clock;
                const ok = RULE_OK[i + 2] ?? null;
                return (
                  <div key={r.label} className="pass-rule">
                    <span className="pass-rule-icon"><Icon className="size-4" strokeWidth={1.6} aria-hidden /></span>
                    <div className="min-w-0"><dt>{r.label}</dt><dd>{r.value}</dd></div>
                    {ok !== null && <span aria-hidden className={`pass-rule-badge${ok ? " is-ok" : ""}`}>{ok ? <Check className="size-3" strokeWidth={2.4} /> : <X className="size-3" strokeWidth={2.4} />}</span>}
                  </div>
                );
              })}
            </dl>
            <div className="pass-note"><Info className="mt-0.5 size-4 shrink-0" aria-hidden /><p>{c.note}</p></div>
          </div>

          <div className="pass-stub">
            <div aria-hidden className="pass-stub-photo"><Photo img={photo("rooms-05")} alt="" sizes="(min-width: 1024px) 40vw, 100vw" className="booking-photo" /><div className="pass-stub-shade" /></div>
            <div className="pass-stub-top">
              <div className="min-w-0"><p>{PROPERTY.name}</p><p>{PROPERTY.city} · Schwäbische Alb</p></div>
              <span className="booking-visual-key"><KeyRound className="size-5" strokeWidth={1.5} aria-hidden /></span>
            </div>
            <div className="pass-stub-body">
              <div className="booking-score">
                <div className="booking-score-dial">
                  <svg aria-hidden viewBox="0 0 100 100">
                    <circle className="booking-score-ring-base" cx="50" cy="50" r="48" />
                    <circle className="booking-score-ring-value" cx="50" cy="50" r="48" pathLength="100" strokeDasharray={`${BOOKING_REVIEW.score * 10} 100`} />
                  </svg>
                  <span className="booking-score-number font-serif">{score}<small>/ 10</small></span>
                </div>
                <div className="booking-score-copy">
                  <p className="text-sm font-semibold">Booking.com</p>
                  <p className="mt-1 text-xs text-primary-foreground/75">{BOOKING_REVIEW.count} {COPY[lang].boutique.reviewCount}</p>
                  <span className="booking-score-caption">{COPY[lang].boutique.reviews}</span>
                </div>
              </div>
              <div className="pass-actions"><BookingLink lang={lang} variant="light">{cta.availability}<ArrowUpRight className="size-4" /></BookingLink><BookingLink lang={lang} variant="ghost-light">{cta.bookingCom}</BookingLink></div>
              <div aria-hidden className="pass-barcode" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { SectionHead };

/** Speedline-style contact stage on the light palette: map hero card, action cards, times. */
export function ContactShowcase({ lang }: { lang: Lang }) {
  const c = COPY[lang].contact;
  const rows = [[c.checkIn, `${PROPERTY.checkInFrom} – ${PROPERTY.checkInUntil}`], [c.checkOut, PROPERTY.checkOutUntil], [c.quiet, `${PROPERTY.quietFrom} – ${PROPERTY.quietUntil}`]] as const;
  const names: Record<string, string> = { de: "Deutsch", en: "English", hu: "Magyar", it: "Italiano", ro: "Română" };
  return (
    <section id="kontakt" className="contact-stage editorial-section border-t">
      <div className="container-page">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow mx-auto">{c.label}</p>
          <h2 className="editorial-title mt-5">{c.titleA} <em className="text-accent">{c.titleB}</em></h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">{c.lead}</p>
          <p className="contact-status mx-auto mt-6"><span aria-hidden className="contact-dot" />{c.status}</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:gap-5">
          <div className="contact-card contact-map reveal p-3 sm:p-4">
            <MapEmbed lang={lang} />
            <div className="flex flex-wrap items-end justify-between gap-4 px-2 pb-2 pt-5">
              <div className="min-w-0"><p className="contact-label">{c.address}</p><address className="mt-2 font-serif text-2xl not-italic leading-snug sm:text-3xl">{PROPERTY.street}<br />{PROPERTY.postalCode} {PROPERTY.city}</address></div>
              <a href={MAPS_URL} target="_blank" rel="noopener" className={btn("primary", "sm")}><Navigation className="size-4" />{COPY[lang].cta.route}</a>
            </div>
          </div>
          <div className="grid gap-4 lg:gap-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="contact-card contact-action reveal group"><span className="contact-icon"><MessageCircle className="size-5" strokeWidth={1.6} /></span><ArrowUpRight aria-hidden className="contact-arrow" /><p className="contact-label mt-6">{c.msgLabel}</p><p className="mt-1 font-semibold">{c.msgTitle}</p><p className="mt-1 text-xs text-muted-foreground">{c.msgText}</p><span className="sr-only"> {COPY[lang].cta.newTab}</span></a>
              <a href={MAPS_URL} target="_blank" rel="noopener" className="contact-card contact-action reveal group"><span className="contact-icon"><MapPin className="size-5" strokeWidth={1.6} /></span><ArrowUpRight aria-hidden className="contact-arrow" /><p className="contact-label mt-6">{c.routeLabel}</p><p className="mt-1 font-semibold">{FULL_ADDRESS}</p><p className="mt-1 text-xs text-muted-foreground">{c.routeText}</p></a>
            </div>
            <div className="contact-card reveal p-6">
              <p className="contact-label flex items-center gap-2"><Clock className="size-4 text-accent" />{c.hours}</p>
              <dl className="mt-3">{rows.map(([k, v], i) => <div key={k} className="flex items-center justify-between gap-4 border-t py-3.5 first:border-t-0"><dt className="flex items-center gap-2 text-sm font-medium">{k}{i === 0 && <span className="contact-today">{c.today}</span>}</dt><dd className="text-sm font-semibold tabular-nums">{v}</dd></div>)}</dl>
            </div>
            <div className="contact-card reveal p-6"><p className="contact-label">{c.arrival}</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.arrivalText}</p><div className="mt-4 flex flex-wrap gap-2" aria-label={c.langs}>{PROPERTY.languages.map(l => <span key={l} className="contact-chip">{names[l]}</span>)}</div></div>
          </div>
        </div>
        <div className="mt-8 flex justify-center"><BookingLink lang={lang}>{COPY[lang].cta.bookingCom}<ArrowUpRight className="size-4" /></BookingLink></div>
      </div>
    </section>
  );
}
