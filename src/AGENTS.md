# Notes for `src/`

- /llms.txt and /sitemap.xml are generated from src/lib (site, content, i18n); robots.txt allows search and AI crawlers.
- No analytics, cookies or third-party trackers on the site.
- AboutStage: fanned photo stack beside a signature bento (foil-edged dark story card, stat tiles with score ring and clock dials, address key-card); colours only from tokens (--forest, --gold, --accent); its in-view effects hang off data-live on .about-bento, and SSR shows final values.
- StayExperience.tsx holds the homepage photo explorer and information sections; its photo selection is user-directed and does not simulate booking availability.
- #erleben `si-*` editorial space index: one active space, CSS clip-path photo reveal and grid-rows accordion, no timers or rotation, off under reduced motion.
