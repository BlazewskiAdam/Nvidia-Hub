# GPU Hub

A catalog for browsing and comparing graphics card specifications, built with
React, TypeScript and Vite.

The project started as a static HTML and Bootstrap site and is being rebuilt.
The app currently contains the page shell. The catalog, filters and card
comparison are planned next.

## Getting started

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

| Command           | Purpose                                    |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Start the development server               |
| `npm run build`   | Type-check and build for production        |
| `npm run preview` | Serve the production build locally         |
| `npm run lint`    | Check the source with Oxlint               |

## Structure

- `src/` contains the React application.
- `public/` contains files served as they are.
- `legacy/` contains the original static site, kept for reference. It is not
  part of the build. Open `legacy/index.html` in a browser to view it.
