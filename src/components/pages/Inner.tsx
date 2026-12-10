import { Link } from "@tanstack/react-router";
import { COPY } from "@/lib/content";
import { PATHS, type Lang } from "@/lib/i18n";
import { IMG } from "@/lib/images";
import { OWNER, PROPERTY, FULL_ADDRESS } from "@/lib/site";
import { PageIntro, PageLayout } from "@/components/haus/Layout";
import { Amenities, BookingBand, ContactDetails, HouseRules, MapEmbed } from "@/components/haus/blocks";
import { FaqCenter } from "@/components/pages/FaqCenter";
import { ArrowRight, Bath } from "lucide-react";
import { BookingLink, btn, Photo } from "@/components/haus/ui";

export function RoomsPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const p = c.pages.rooms;
  return (
    <PageLayout lang={lang} page="rooms">
      <PageIntro lang={lang} title={p.title} intro={p.intro} crumb={c.nav.rooms} />
      <section className="editorial-section container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="reveal-media aspect-[4/3] overflow-hidden rounded-lg"><Photo img={IMG.room} alt={c.rooms.images[0]!.alt} eager /></div>
        <div>
          <h2 className="reveal text-4xl sm:text-5xl">{p.roomsTitle}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{p.roomsText}</p><p className="mt-6 flex items-start gap-3 border-t pt-5 text-sm font-medium"><Bath className="size-5 shrink-0 text-accent" />{c.boutique.bathNote}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingLink lang={lang}>{c.cta.availability}</BookingLink><Link to={PATHS.gallery[lang]} search={{k:"rooms"}} className="editorial-link">{c.nav.gallery}<ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
      <section className="editorial-section border-y bg-secondary/40">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="lg:order-2 grid grid-cols-2 gap-4">
            <div className="reveal lift aspect-[3/4] overflow-hidden rounded-lg"><Photo img={IMG.kitchen} alt={c.rooms.images[2]!.alt} sizes="(min-width:1024px) 25vw, 50vw" /></div>
            <div className="reveal lift aspect-[3/4] overflow-hidden rounded-lg"><Photo img={IMG.living} alt={c.rooms.images[1]!.alt} sizes="(min-width:1024px) 25vw, 50vw" /></div>
          </div>
          <div>
            <h2 className="reveal text-4xl sm:text-5xl">{p.sharedTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{p.sharedText}</p>
            <h3 className="eyebrow mt-10">{p.ideal}</h3>
            <ul className="mt-4 space-y-2">
              {p.idealItems.map((i) => <li key={i} className="border-l-2 border-accent pl-4 leading-relaxed">{i}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="editorial-section container-page">
        <h2 className="reveal text-4xl sm:text-5xl">{c.amenities.title}</h2>
        <div className="mt-10"><Amenities lang={lang} /></div>
      </section>
      <BookingBand lang={lang} />
    </PageLayout>
  );
}

export function LocationPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const p = c.pages.location;
  return (
    <PageLayout lang={lang} page="location">
      <PageIntro lang={lang} title={p.title} intro={p.intro} crumb={c.nav.location} />
      <section className="editorial-section container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="reveal-media aspect-[4/3] overflow-hidden rounded-lg"><Photo img={IMG.region} alt={c.location.imgAlt} eager /></div>
        <div>
          <h2 className="reveal text-4xl sm:text-5xl">{p.areaTitle}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{p.areaText}</p>
          <ul className="mt-8 space-y-5">
            {c.location.highlights.map((h) => (
              <li key={h.title} className="border-l-2 border-accent pl-4">
                <h3 className="text-2xl">{h.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="editorial-section border-y bg-secondary/40">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="reveal text-4xl sm:text-5xl">{p.getting}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{p.gettingText}</p>
            <h3 className="eyebrow mt-10">{c.pages.distances.title}</h3>
            <dl className="mt-4 divide-y rounded-lg border bg-card">
              {c.pages.distances.items.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 px-5 py-3">
                  <dt className="text-sm">{k}</dt>
                  <dd className="text-sm font-medium tabular-nums text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{c.stayGuide.nearbyNote}</p><div className="mt-8"><p className="mb-3 text-xs font-medium">{c.boutique.official}</p><div className="flex flex-wrap gap-5 text-xs underline underline-offset-4"><a href="https://www.gammertingen.de/" target="_blank" rel="noopener noreferrer">Gammertingen</a><a href="https://www.laucherttal.de/" target="_blank" rel="noopener noreferrer">Laucherttal</a><a href="https://www.schwaebischealb.de/" target="_blank" rel="noopener noreferrer">Schwäbische Alb</a></div></div><div className="mt-10"><ContactDetails lang={lang} /></div>
          </div>
          <MapEmbed lang={lang} />
        </div>
      </section>
      <BookingBand lang={lang} />
    </PageLayout>
  );
}

export function FaqPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <PageLayout lang={lang} page="faq">
      <PageIntro lang={lang} title={c.pages.faq.title} intro={c.pages.faq.intro} crumb={c.nav.faq} />
      <FaqCenter lang={lang} />
      <BookingBand lang={lang} />
    </PageLayout>
  );
}

export function ContactPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <PageLayout lang={lang} page="contact">
      <PageIntro lang={lang} title={c.pages.contact.title} intro={c.pages.contact.intro} crumb={c.nav.contact} />
      <section className="container-page grid gap-12 py-20 lg:grid-cols-2">
        <ContactDetails lang={lang} />
        <MapEmbed lang={lang} />
      </section>
      <section className="container-page pb-20">
        <h2 className="text-4xl">{c.booking.title}</h2>
        <div className="mt-8"><HouseRules lang={lang} /></div>
        <p className="mt-4 text-sm text-muted-foreground">{c.booking.note}</p>
      </section>
    </PageLayout>
  );
}

function Field({ label, value, pending }: { label: string; value: string | null; pending: string }) {
  return (
    <p><span className="font-medium">{label}:</span> {value ?? <span className="rounded bg-sand px-1.5 text-muted-foreground">[{pending}]</span>}</p>
  );
}

export function ImprintPage({ lang }: { lang: Lang }) {
  const c = COPY[lang]; const l = c.legalPage;
  return <PageLayout lang={lang} page="imprint"><PageIntro lang={lang} title={c.footer.imprint} intro={c.legal.pendingNote} crumb={c.footer.imprint} /><section className="editorial-section container-page max-w-3xl space-y-8 leading-relaxed"><div className="space-y-3"><h2 className="text-3xl">{PROPERTY.name}</h2><p>{FULL_ADDRESS}</p><Field label={l.operator} value={OWNER.operatorName} pending={c.legal.pending} /><Field label={l.address} value={OWNER.operatorAddress} pending={c.legal.pending} /></div><div className="space-y-3"><h2 className="text-3xl">{c.nav.contact}</h2><Field label={c.contact.phone} value={OWNER.phone} pending={c.legal.pending} /><Field label={c.contact.email} value={OWNER.email} pending={c.legal.pending} /><Field label={l.vat} value={OWNER.vatId} pending={c.legal.pending} /></div></section></PageLayout>;
}

export function PrivacyPage({ lang }: { lang: Lang }) {
 const c = COPY[lang]; const l = c.legalPage;
 return <PageLayout lang={lang} page="privacy"><PageIntro lang={lang} title={c.footer.privacy} intro={c.legal.pendingNote} crumb={c.footer.privacy} /><section className="editorial-section container-page max-w-3xl space-y-8 leading-relaxed"><div className="space-y-3"><Field label={l.operator} value={OWNER.operatorName} pending={c.legal.pending} /><Field label={l.address} value={OWNER.operatorAddress} pending={c.legal.pending} /><Field label={c.contact.email} value={OWNER.email} pending={c.legal.pending} /><Field label={l.hosting} value={null} pending={c.legal.pending} /></div>{l.sections.map((item,i) => <div key={item.title} className="space-y-3"><h2 className="text-3xl">{i+1}. {item.title}</h2><p className="text-sm leading-[1.9] text-muted-foreground">{item.text}</p></div>)}<p className="text-sm text-muted-foreground">{c.legal.pendingNote}</p><Link to={PATHS.home[lang]} className={btn("outline")}>{c.nav.home}</Link></section></PageLayout>;
}
