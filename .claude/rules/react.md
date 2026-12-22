---
paths:
  - 'src/**/*.{js,jsx}'
---

# React Development Rules

## JavaScript

- Use JavaScript and JSX only.
- Use functional components.
- Use PascalCase for component names.
- Use camelCase for hooks and utility functions.
- Prefer named functions for React components.

## Components

- Keep components focused on a single responsibility.
- Extract reusable logic only when necessary.
- Use props to customize reusable components.
- Do not create unnecessary wrapper components.

## Hooks

- Follow the Rules of React.
- Use custom hooks for reusable stateful logic.
- Do not call hooks conditionally.

## React Compiler

- React Compiler is enabled.
- Keep components and hooks compatible with React Compiler.
- Avoid unnecessary React.memo, useMemo, and useCallback.
- Do not modify the compiler configuration.

## Routing

- Use the existing React Router configuration.
- Keep route definitions in src/routes.
- Keep page components in src/pages.
