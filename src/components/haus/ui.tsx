import type { ReactNode } from "react";
import { KeyRound } from "lucide-react";
import { BOOKING_URL } from "@/lib/site";
import { COPY } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "ghost-light";
const variants: Record<Variant, string> = {
  primary: "bg-action text-action-foreground hover:bg-action/85",
  outline: "border border-foreground/25 text-foreground hover:border-foreground/60 hover:bg-card",
  light: "bg-card text-foreground hover:bg-sand",
  "ghost-light": "border border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10",
};
export const btn = (v: Variant = "primary", size: "md" | "sm" = "md") =>
  cn(
    "hospitality-button inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    size === "md" ? "min-h-12 px-6 text-sm" : "min-h-10 px-4 text-sm",
    variants[v],
  );

/** Every booking action opens the official Booking.com listing in a new tab. */
export function BookingLink({ lang, children, variant = "primary", size = "md", className }: { lang: Lang; children: ReactNode; variant?: Variant; size?: "md" | "sm"; className?: string }) {
  return (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={cn(btn(variant, size), className)} data-booking-link>
      {children}
      <BookingLogo />
      <span className="sr-only"> {COPY[lang].cta.newTab}</span>
    </a>
  );
}

export function SectionHead({ label, title, children, center, light }: { label: string; title: string; children?: ReactNode; center?: boolean | undefined; light?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className={cn("eyebrow", light && "!text-action")}>{label}</p>
      <h2 className="mt-3 text-4xl leading-[1.08] sm:text-5xl">{title}</h2>
      {children && <div className={cn("mt-5 text-base leading-relaxed sm:text-lg", light ? "text-forest-foreground/80" : "text-muted-foreground")}>{children}</div>}
    </div>
  );
}

/** Responsive photo from a 640/1280 WebP pair. */
export function Photo({ img, alt, className, sizes = "(min-width: 1024px) 50vw, 100vw", eager }: { img: { sm: string; lg: string }; alt: string; className?: string | undefined; sizes?: string; eager?: boolean | undefined }) {
  return (
    <img
      src={img.lg}
      srcSet={`${img.sm} 640w, ${img.lg} 1280w`}
      sizes={sizes}
      width={1280}
      height={960}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

/** Booking.com wordmark badge, shown on every booking action. */
export function BookingLogo({ className }: { className?: string }) {
  return (
    <span className={cn("booking-mark", className)} aria-hidden="true">
      <span className="booking-mark-ring" />
      <KeyRound className="booking-mark-icon" strokeWidth={1.6} />
    </span>
  );
}
