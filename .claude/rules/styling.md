---
paths:
  - 'src/**/*.scss'
  - 'src/**/*.{js,jsx}'
---

# Styling Rules

## General

- Use CSS Modules for component-specific styles.
- Use SCSS for shared styling utilities.
- Avoid unnecessary global CSS.
- Do not introduce Tailwind CSS.
- Avoid inline styles unless necessary.

## File Naming

Component styles must use:

ComponentName.module.scss

Examples:

- Button.module.scss
- Header.module.scss
- MainLayout.module.scss

## Structure

Keep component styles next to their components.

Shared variables and mixins belong in src/styles.

## SCSS

- Use @use instead of deprecated @import.
- Reuse existing variables and mixins.
- Avoid deeply nested selectors.
- Avoid unnecessary !important declarations.

## Layout

- Preserve the shared MainLayout structure.
- Use the existing container width variables.
- Keep responsive layouts flexible.
- Do not introduce fixed page heights unnecessarily.

## Design

- Do not invent a new design system.
- Follow the provided design specifications.
- Reuse shared styles where applicable.
