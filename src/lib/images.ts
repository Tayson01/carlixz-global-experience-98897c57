// Fixed photo slots on the pages, taken from the owner's real photos (src/lib/gallery.ts).
import { photo } from "./gallery";

export const IMG = {
  hero: photo("house-01"),
  room: photo("rooms-06"),
  kitchen: photo("kitchen-01"),
  living: photo("lounge-13"),
  garden: photo("garden-01"),
  region: photo("house-02"),
};
export type ImgKey = keyof typeof IMG;
