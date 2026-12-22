# Project Instructions

## Project Overview

Smida is a team frontend project that introduces fragrance (scent) categories.
It is built with React and Vite.

Current routes (defined in `src/routes/AppRouter.jsx`):

- `/` — Home (`src/pages/Home.jsx`)
- `/list` — Scent list (`src/pages/List/List.jsx`)
- `/detail/:scentName` — Scent detail (`src/pages/Detail/Detail.jsx`)
- `*` — NotFound (`src/pages/NotFound.jsx`)

Scent data is currently mock data kept inside the List and Detail pages.
There is no backend or API yet.

Follow the existing project architecture and coding conventions.
Respond in Korean unless the user writes in another language.

## Tech Stack

- React
- Vite
- JavaScript (JSX)
- React Compiler
- npm
- React Router
- CSS Modules
- SCSS
- ESLint
- Prettier

## Package Manager

- Use npm only.
- Do not use pnpm or yarn.
- Keep package-lock.json updated.
- Do not install unnecessary dependencies.

## Architecture

Follow the existing directory structure.

Existing directories:

- src/layouts: Shared layouts (MainLayout with header/footer)
- src/pages: Page components
- src/routes: Routing configuration
- src/utils: Utility functions
- src/styles: Global styles, variables, and mixins

Create these only when first needed, following the same naming conventions:

- src/components: Reusable components
- src/hooks: Custom hooks
- src/constants: Constants
- src/assets: Static assets

Do not reorganize directories without approval.

## Imports

- Use @/ for imports between different directories.
- Use relative imports for files in the same directory.
- Do not introduce unnecessary barrel files.

## Development Rules

- Use JavaScript and JSX.
- Do not introduce TypeScript.
- Prefer simple and readable implementations.
- Reuse existing components when appropriate.
- Avoid unnecessary abstractions.
- Do not add libraries without approval.

## React Compiler

React Compiler is enabled.

- Follow the Rules of React.
- Avoid unnecessary manual memoization.
- Do not disable React Compiler.
- Do not modify compiler configuration without approval.

## Styling

- Use CSS Modules for component styles.
- Use SCSS for shared styling utilities.
- Avoid unnecessary global styles.
- Do not introduce Tailwind CSS.

## API

- Use the native Fetch API when necessary.
- Do not introduce Axios or additional API libraries without approval.

## Commands

- `npm install` — install dependencies (Node version: see `.nvmrc`)
- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run format` — apply Prettier formatting
- `npm run format:check` — check Prettier formatting

## Verification

After modifying code, run relevant checks.

- npm run lint
- npm run format:check
- npm run build

Report any errors clearly.

## Important

- Preserve existing functionality.
- Do not modify unrelated files.
- Do not make unnecessary architectural changes.
- Explain significant changes before implementing them.
- Ask before making destructive changes.
