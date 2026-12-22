# Website

React site built with Vite and React Router.

```sh
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Editing content

All placeholder text is in `[brackets]`, in both languages. To find what is left:

```sh
grep -rn "\[" src/data src/pages | grep -E "'\[[^']"
```

- `src/data/site.js`: company name, mission, contact details
- `src/data/slides.js`: home page slideshow (images go in `public/images/slides/`)
- `src/data/programs.js`: program cards (images go in `public/images/programs/`)
- `src/data/team.js`: team members (photos go in `public/images/team/`)
- `src/data/projects.js`: community projects
- `src/pages/`: text for each page
- `src/index.css`: styling; the colors are variables at the top

## Languages

The site is in English and Simplified Chinese. Text is written as a pair, in both `src/data/` and `src/pages/`:

```js
title: {
  en: 'Education',
  zh: '教育',
},
```

If `zh` is missing or blank, the English text is shown. Text that is the same in both languages, such as an email address, can be a plain string.

The first visit uses the browser's language preference, with English as the default. The button in the header switches language, and that choice is remembered. This logic is in `src/i18n.jsx`.

## Deploying

Every push to `main` builds the site and publishes it to https://ralphwx.github.io/hfew/ (see `.github/workflows/deploy.yml`). In the repository's Settings → Pages, Source must be set to GitHub Actions.

To move to a custom domain, change `base` in `vite.config.js` to `'/'`.
