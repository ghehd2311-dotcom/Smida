# Project Instructions

## Project Overview

This is a team frontend project built with React and Vite.

Follow the existing project architecture and coding conventions.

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

- src/components: Reusable components
- src/layouts: Shared layouts
- src/pages: Page components
- src/routes: Routing configuration
- src/hooks: Custom hooks
- src/utils: Utility functions
- src/constants: Constants
- src/assets: Static assets
- src/styles: Global styles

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
