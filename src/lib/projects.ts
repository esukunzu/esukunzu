import type { ImageMetadata } from "astro";

export interface ProjectLink {
  /** Text shown for the link, e.g. "Live site" or "Source". */
  label: string;
  /** Full URL (https://…) or a path on this site (/project/page.html). */
  href: string;
}

export interface Project {
  title: string;
  /** One or two sentences about the project. */
  description: string;
  year?: number | string;
  /** Small labels shown under the description, e.g. ["Astro", "GSAP"]. */
  tags?: string[];
  /** File name inside src/assets/projects/, e.g. "my-project.jpg". */
  image?: string;
  /** Describes the image for screen readers. Defaults to "Preview of <title>". */
  imageAlt?: string;
  /** Short status shown next to the year, e.g. "In progress". */
  status?: string;
  /** Makes the card span the full width of the grid. */
  featured?: boolean;
  /** The first link is also used when the image is clicked. */
  links?: ProjectLink[];
}

// Every image in src/assets/projects/ is picked up automatically and optimised
// at build time (resized, converted to modern formats).
const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/projects/*.{jpg,jpeg,png,webp,avif,gif}",
  { eager: true },
);

/** Finds the image file named in a project, or undefined if it has none. */
export function getProjectImage(project: Project): ImageMetadata | undefined {
  if (!project.image) return undefined;

  const match = images[`/src/assets/projects/${project.image}`];
  if (match) return match.default;

  const found = Object.keys(images).map((path) => path.split("/").pop());
  throw new Error(
    `"${project.title}" points at the image "${project.image}", but there is no such file in src/assets/projects/. ` +
      (found.length
        ? `Files found there: ${found.join(", ")}.`
        : "That folder has no images yet."),
  );
}

export const isExternal = (href: string): boolean => /^https?:\/\//i.test(href);
