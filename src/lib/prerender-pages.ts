// Every public page is identical for every visitor, so the build renders them once to static HTML.
// Kept import-free from the app (only plain data modules) so vite.config.ts can load it.
import { PATHS } from "./i18n";

export function prerenderPaths(): string[] {
  return Object.values(PATHS).flatMap((p) => [p.de, p.en, p.ro]);
}
