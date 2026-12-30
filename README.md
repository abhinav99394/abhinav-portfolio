# Abhinav Kumar — Portfolio

A responsive personal portfolio built with React, Vite, JavaScript and custom CSS. It presents Abhinav Kumar's software development focus, experience, skills, certifications, contact information, and the ServQly and Taash Hisab projects. A persistent light/dark theme toggle is included.

## Development

```sh
npm install
npm run dev
```

## Validation and preview

```sh
npm run build
npm run lint
npm run preview
```

## Project structure

- `src/App.jsx` composes the portfolio sections and project routes.
- `src/components/PortfolioComponents.jsx` contains shared navigation, section, skill, expertise and footer components.
- `src/components/projects/` contains the ServQly and Taash Hisab cards and detail pages.
- `src/data/` stores portfolio and project content.
- `src/assets/` contains the profile image.
- `src/App.css` contains section layouts and responsive styles.
- `src/index.css` contains global styles and light/dark theme tokens.
- `public/ak-mark.svg` is the favicon referenced by `index.html`.
