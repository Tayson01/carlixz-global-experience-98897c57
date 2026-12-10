import { useEffect, useRef, type ReactNode } from "react";

/** Shared progressive enhancement: visible SSR, one-shot reveals, scroll-only work. */
export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    element.dataset["ready"] = "true";
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (preference.matches) return;
        const media = entry.target.classList.contains("editorial-photo") || entry.target.classList.contains("reveal-media");
        const heading = entry.target.matches("h2, h3");
        const siblings = [...(entry.target.parentElement?.children ?? [])];
        const delay = Math.min(Math.max(siblings.indexOf(entry.target), 0), 5) * 85;
        const animation = entry.target.animate(media ? [
          { clipPath: "inset(8% 3% 8% 3% round 2px)", transform: "translateY(28px) scale(.98)" },
          { clipPath: "inset(0% 0% 0% 0% round 2px)", transform: "none" },
        ] : [
          { opacity: .15, transform: `translateY(${heading ? 30 : 24}px)` },
          { opacity: 1, transform: "none" },
        ], { duration: media ? 1200 : heading ? 950 : 800, delay, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    }, { threshold: .06 });
    const selector = ".reveal, .reveal-media, .editorial-photo, h2, .stay-editorial article, details, .gallery-editorial li";
    const observeContent = () => element.querySelectorAll(selector).forEach(target => {
      if (seen.has(target) || target.closest(".hospitality-hero, [role=dialog]")) return;
      seen.add(target);
      // Animate one layer, never a parent and its nested photo/text together.
      if (!target.parentElement?.closest(selector)) observer.observe(target);
    });
    observeContent();
    const marks = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      marks.unobserve(entry.target);
    }), { threshold: .3 });
    element.querySelectorAll(".about-title, .about-lead, .booking-stage, .stay-guide-stage").forEach(target => marks.observe(target));
    const mutations = new MutationObserver(observeContent);
    mutations.observe(element, { childList: true, subtree: true });
    const depth = [...element.querySelectorAll<HTMLElement>(".photo-depth")];
    const desktop = window.matchMedia("(min-width: 1024px)");
    const progress = element.querySelector<HTMLElement>(".reading-progress");
    let frame = 0;
    const update = () => {
      frame = 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      progress?.style.setProperty("transform", `scaleX(${total > 0 ? window.scrollY / total : 0})`);
      const hero = element.querySelector<HTMLElement>(".hero-copy");
      if (hero) {
        if (preference.matches || !desktop.matches) hero.style.removeProperty("--hero-out");
        else hero.style.setProperty("--hero-out", String(Math.min(window.scrollY / 700, 1)));
      }
      depth.forEach(layer => {
        if (preference.matches || !desktop.matches) {
          layer.style.removeProperty("--depth-y");
          return;
        }
        const bounds = layer.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
        const speed = Number(layer.dataset["speed"] ?? "1");
        const limit = 24 * Math.abs(speed);
        const offset = Math.max(-limit, Math.min(limit, (window.innerHeight / 2 - bounds.top - bounds.height / 2) * .045 * speed));
        layer.style.setProperty("--depth-y", `${offset}px`);
      });
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const cancelMotion = () => { if (preference.matches) animations.forEach(animation => animation.cancel()); schedule(); };
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const pointerLight = (event: PointerEvent) => {
      if (!finePointer.matches || preference.matches || !(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>(".hospitality-hero, .amenity-item, .stay-editorial article, .editorial-photo, .booking-card, .booking-step, .booking-rule, .booking-visual, .stay-guide-card, .stay-guide-visual");
      if (!target) return;
      const bounds = target.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      target.style.setProperty("--pointer-x", `${x}px`);
      target.style.setProperty("--pointer-y", `${y}px`);
      if (target.classList.contains("booking-card")) {
        target.style.setProperty("--booking-ry", `${((x / bounds.width) - .5) * 2.4}deg`);
        target.style.setProperty("--booking-rx", `${(.5 - (y / bounds.height)) * 2}deg`);
      }
    };
    const resetTilt = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>(".booking-card");
      if (!card || (event.relatedTarget instanceof Node && card.contains(event.relatedTarget))) return;
      card.style.removeProperty("--booking-rx");
      card.style.removeProperty("--booking-ry");
    };
    element.addEventListener("pointermove", pointerLight, { passive: true });
    element.addEventListener("pointerout", resetTilt, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", cancelMotion);
    update();
    return () => {
      observer.disconnect();
      mutations.disconnect();
      marks.disconnect();
      animations.forEach(animation => animation.cancel());
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", cancelMotion);
      element.removeEventListener("pointermove", pointerLight);
      element.removeEventListener("pointerout", resetTilt);
    };
  }, []);
  return <div ref={root} className="home-motion">
    <div aria-hidden="true" className="reading-progress" />
    {children}
  </div>;
}