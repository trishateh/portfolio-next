# trishateh.com

My portfolio. Next.js 14 (App Router), TypeScript and Tailwind CSS, hosted on Netlify.

```bash
npm install
npm run dev
```

`npm run build` makes the production build and `npm run lint` checks the code.

## Where things are

| To change | Edit |
| --- | --- |
| Words on the home page | `src/content/home.ts` |
| The "Everything I’ve built" list | `src/lib/projects.ts` |
| A project page | `src/lib/case-studies/` |
| Colours and themes | `src/app/globals.css` |
| Home page layout | `src/app/components/home/home.module.css` |
| Artwork sizes and alt text | `src/lib/art.ts` |

[DESIGN.md](DESIGN.md) explains the look and the rules behind it.

### Adding a project page

1. Copy one of the files in `src/lib/case-studies/` and add it to `index.ts` there.
2. Put a 1200×630 JPG named after its slug in `public/images/og/`. It's the picture people see when they share the link.
3. Link to it from `src/lib/projects.ts`.

The sitemap picks it up by itself.

## Contact form

The form uses [Netlify Forms](https://docs.netlify.com/forms/setup/). Netlify finds it through `public/__forms.html`, so the field names there have to match `ContactForm.tsx`. It only works once deployed: locally, sending shows the error message.

## Icons

`src/app/icon.svg` is the source. After changing it, run `node scripts/generate-icons.mjs`.
