// Real photos of the house supplied by the owner (deduplicated). Each id has a local 640px (sm)
// and 1280px (lg) WebP in src/assets/gallery, so Git clones and imports need no external asset service.
export const GALLERY_CATS = ["house", "rooms", "bath", "lounge", "kitchen", "garden"] as const;
export type GalleryCat = (typeof GALLERY_CATS)[number];

function isGalleryCat(value: string | undefined): value is GalleryCat {
  return GALLERY_CATS.some(category => category === value);
}

const images = import.meta.glob<string>("../assets/gallery/*.webp", { eager: true, query: "?url", import: "default" });
const url = (file: string) => images[`../assets/gallery/${file}.webp`] ?? "";

const RAW: [string, number, number][] = [
  ["house-01", 1024, 768],
  ["bath-01", 576, 768],
  ["house-02", 576, 768],
  ["rooms-01", 1024, 768],
  ["bath-02", 576, 768],
  ["rooms-02", 1024, 768],
  ["rooms-03", 576, 768],
  ["bath-03", 576, 768],
  ["rooms-04", 576, 768],
  ["house-03", 576, 768],
  ["bath-04", 576, 768],
  ["bath-05", 576, 768],
  ["bath-06", 576, 768],
  ["bath-07", 576, 768],
  ["house-04", 576, 768],
  ["rooms-05", 1024, 768],
  ["bath-08", 576, 768],
  ["bath-09", 576, 768],
  ["bath-10", 576, 768],
  ["house-05", 576, 768],
  ["house-06", 576, 768],
  ["bath-11", 576, 768],
  ["bath-12", 576, 768],
  ["house-07", 576, 768],
  ["lounge-01", 1024, 768],
  ["lounge-02", 1024, 768],
  ["lounge-03", 576, 768],
  ["house-08", 576, 768],
  ["rooms-06", 576, 768],
  ["rooms-07", 576, 768],
  ["rooms-08", 576, 768],
  ["rooms-09", 576, 768],
  ["rooms-10", 576, 768],
  ["rooms-11", 576, 768],
  ["rooms-12", 576, 768],
  ["lounge-04", 576, 768],
  ["lounge-05", 576, 768],
  ["lounge-06", 576, 768],
  ["lounge-07", 1024, 768],
  ["lounge-08", 576, 768],
  ["bath-13", 576, 768],
  ["bath-14", 576, 768],
  ["bath-15", 576, 768],
  ["rooms-13", 576, 768],
  ["lounge-09", 576, 768],
  ["garden-01", 576, 768],
  ["garden-02", 576, 768],
  ["rooms-14", 576, 768],
  ["rooms-15", 576, 768],
  ["rooms-16", 576, 768],
  ["rooms-17", 576, 768],
  ["rooms-18", 576, 768],
  ["bath-16", 576, 768],
  ["rooms-19", 576, 768],
  ["rooms-20", 576, 768],
  ["rooms-21", 576, 768],
  ["rooms-22", 576, 768],
  ["lounge-10", 576, 768],
  ["bath-17", 576, 768],
  ["bath-18", 576, 768],
  ["rooms-23", 576, 768],
  ["rooms-24", 576, 768],
  ["bath-19", 576, 768],
  ["bath-20", 576, 768],
  ["bath-21", 576, 768],
  ["lounge-11", 576, 768],
  ["lounge-12", 576, 768],
  ["house-09", 576, 768],
  ["house-10", 576, 768],
  ["house-11", 576, 768],
  ["house-12", 576, 768],
  ["house-13", 576, 768],
  ["house-14", 576, 768],
  ["house-15", 576, 768],
  ["lounge-13", 1024, 768],
  ["lounge-14", 576, 768],
  ["lounge-15", 576, 768],
  ["lounge-16", 576, 768],
  ["lounge-17", 576, 768],
  ["lounge-18", 576, 768],
  ["lounge-19", 576, 768],
  ["lounge-20", 576, 768],
  ["lounge-21", 576, 768],
  ["lounge-22", 576, 768],
  ["kitchen-01", 1024, 768],
  ["kitchen-02", 576, 768],
  ["kitchen-03", 576, 768],
  ["rooms-25", 576, 768],
  ["rooms-26", 576, 768],
  ["rooms-27", 576, 768],
  ["rooms-28", 576, 768],
  ["rooms-29", 1024, 768],
  ["rooms-30", 1024, 768],
  ["rooms-31", 1024, 768],
  ["rooms-32", 576, 768],
  ["rooms-33", 576, 768],
  ["rooms-34", 576, 768],
  ["rooms-35", 576, 768],
  ["rooms-36", 576, 768],
  ["rooms-37", 1024, 768],
  ["rooms-38", 1024, 768],
  ["rooms-39", 576, 768],
  ["bath-22", 576, 768],
  ["garden-03", 576, 768],
  ["garden-04", 576, 768],
  ["garden-05", 576, 768],
  ["garden-06", 576, 768],
  ["garden-07", 1024, 768],
  ["garden-08", 576, 768],
  ["garden-09", 1024, 768],
  ["house-16", 576, 768],
];

export type GalleryPhoto = { id: string; cat: GalleryCat; w: number; h: number; sm: string; lg: string };

export const GALLERY: GalleryPhoto[] = RAW.map(([id, w, h]) => {
  const category = id.split("-")[0];
  if (!isGalleryCat(category)) throw new Error(`Unknown gallery category for ${id}`);
  return {
    id,
    cat: category,
    w,
    h,
    sm: url(`${id}-sm`),
    lg: url(`${id}-lg`),
  };
});

/** One photo by id, for fixed slots on the pages. */
export function photo(id: string): { sm: string; lg: string } {
  const p = GALLERY.find((g) => g.id === id);
  return { sm: p?.sm ?? "", lg: p?.lg ?? "" };
}
