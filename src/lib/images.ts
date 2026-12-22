// =====================================================
// project photographs — one place that knows where they live.
// every image sits in src/assets/projects/<slug>/ and is named
// hero.jpg, 01.jpg, 02.jpg ... the build resizes each one into
// several widths and a modern format, so a phone never downloads
// the file a large screen needs.
// =====================================================
import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import type { Project } from "../data/projects";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/projects/**/*.{jpg,jpeg,png,webp}",
  { eager: true }
);

/** look up a photograph by its key, e.g. "villa-hariss/hero.jpg" */
export const projectImage = (key?: string | null): ImageMetadata | undefined =>
  key ? files[`../assets/projects/${key}`]?.default : undefined;

/** the image that stands for a project in grids and share cards */
export const coverOf = (p: Project): ImageMetadata | undefined =>
  projectImage(p.heroImage) ?? projectImage(p.photos?.find((ph) => ph.src)?.src);

/** widths the build prepares, never larger than the original */
export const widthsFor = (img: ImageMetadata, wanted: number[]) => {
  const fit = wanted.filter((w) => w < img.width);
  return fit.length === wanted.length ? fit : [...fit, img.width];
};

/** a 1200 x 630 card for whatsapp, linkedin and other link previews */
export const shareCard = async (img?: ImageMetadata) =>
  img
    ? (await getImage({ src: img, width: 1200, height: 630, fit: "cover", format: "jpg", quality: 82 })).src
    : undefined;

/** the largest version, opened in the full-screen viewer */
export const fullFrame = async (img: ImageMetadata) =>
  (await getImage({ src: img, width: Math.min(img.width, 2000), format: "webp", quality: 86 })).src;
