# esukunzu

Personal site, built with [Astro](https://astro.build) and [GSAP](https://gsap.com).

## Run it locally

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev       # live preview at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Add a project to the portfolio

Open **`src/data/projects.ts`**, copy the template from the comment at the top
into the `projects` list, and fill it in. Projects appear in the order they are
listed. Only `title` and `description` are required.

To give a project a picture, drop the image into `src/assets/projects/` and put
its file name in `image`. It is resized and compressed automatically. Projects
without an image show a plus-sign placeholder.

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/projects.ts` | The portfolio content, the file you edit most |
| `src/pages/` | One file per page (home, about, portfolio, contact) |
| `src/components/ProjectCard.astro` | How a single project looks |
| `src/layouts/` | The shared page shell, nav and footer |
| `src/styles/global.css` | Shared colours, fonts and layout |
| `src/scripts/` | Cursor, page transitions, scroll effects, home page dot field |
| `public/` | Files served exactly as they are (`systim.html`, `project/dotbackground.html`) |

## Deploying

Pushing to `main` publishes the site through GitHub Pages
(`.github/workflows/deploy.yml`). In the repository's Settings → Pages, the
Source must be set to **GitHub Actions**. The workflow works out the site's
address on its own, so it works for a `github.io/<repo>` address and for a
custom domain.
