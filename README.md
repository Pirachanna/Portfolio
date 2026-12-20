# Pirachanna Portfolio

Responsive React portfolio built with Vite, TypeScript, and Tailwind CSS.

## Run locally

Requires Node.js.

```sh
npm install
npm run dev
```

Run the type check and production build with:

```sh
npm run lint
npm run build
```

## Deploy to GitHub Pages

The `deploy` script builds the site with the `/Portfolio/` base path and publishes
the `dist` directory to the `gh-pages` branch:

```sh
npm run deploy
```

In the repository's GitHub Pages settings, select the `gh-pages` branch and
the `/(root)` folder.

The contact form submits to the backend endpoint configured in
`src/data/portfolioContent.ts`.
