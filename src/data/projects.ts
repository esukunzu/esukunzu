import type { Project } from "../lib/projects";

/**
 * ✦ YOUR PROJECTS LIVE HERE ✦
 *
 * The Portfolio page is built from this list, in this order. To add a project:
 *
 *   1. Copy the template below and paste it into the list (top = shown first).
 *   2. Fill it in. Only `title` and `description` are required.
 *   3. (Optional) Drop a screenshot into  src/assets/projects/  and put its
 *      file name in `image`. It gets resized and compressed automatically.
 *
 * Template:
 *
 *   {
 *     title: "My Project",
 *     description: "One or two sentences about what it is.",
 *     year: 2026,
 *     tags: ["Astro", "GSAP"],
 *     image: "my-project.jpg",
 *     imageAlt: "Screenshot of the home page",
 *     status: "In progress",
 *     featured: true,
 *     links: [
 *       { label: "Live site", href: "https://example.com" },
 *       { label: "Source", href: "https://github.com/esukunzu/my-project" },
 *     ],
 *   },
 *
 * What each field does:
 *   title        Project name.
 *   description  Short summary shown under the title.
 *   year         Shown top-right of the card.
 *   tags         Small labels (tools, topics).
 *   image        File name inside src/assets/projects/ (not a path, just the name).
 *   imageAlt     Describes the image for screen readers.
 *   status       Short note next to the year, e.g. "In progress".
 *   featured     true = the card spans the full width. Use it sparingly.
 *   links        Buttons under the card. The first one also opens when the
 *                image is clicked. Use full URLs for other sites, or a path
 *                like "/project/page.html" for a page on this site.
 *
 * Projects without an image get a plus-sign placeholder, so it's fine to add
 * a project now and add its screenshot later.
 */
export const projects: Project[] = [
  {
    title: "Personal site",
    description:
      "The site you're on right now: a quiet, dark home for my work, built with Astro and animated with GSAP.",
    year: 2026,
    tags: ["Astro", "GSAP", "CSS"],
    featured: true,
    links: [{ label: "Source", href: "https://github.com/esukunzu/esukunzu" }],
  },
  {
    title: "Dot Plus Field",
    description:
      "An interactive canvas background: a grid of plus signs that grows, turns and glows gold around the cursor.",
    year: 2026,
    tags: ["Canvas", "JavaScript"],
    links: [{ label: "View it", href: "/project/dotbackground.html" }],
  },
  {
    title: "Systim",
    description: "A website in the works. It isn't deployed yet, so check back soon.",
    year: 2026,
    status: "In progress",
  },
];
