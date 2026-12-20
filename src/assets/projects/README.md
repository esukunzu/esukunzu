# Project images

Drop a screenshot or cover image for a project in this folder (`.jpg`, `.png`,
`.webp`, `.avif` or `.gif`), then use its file name in `src/data/projects.ts`:

```ts
{
  title: "My Project",
  description: "…",
  image: "my-project.jpg",
}
```

Images are resized and compressed automatically when the site is built, so
you can use full-size screenshots. A 16:10 shape (for example 1600 × 1000)
fits the cards best.
