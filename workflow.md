# Vite + React + SWC + Tailwind Workflow

This diagram shows how Vite, React, SWC, and the Tailwind plugin work together when you run `npm run dev`.

```
                ┌─────────────────────────┐
                │  Your Source Files      │
                │ src/App.tsx, src/index.css │
                └──────────┬─────────────┘
                           │
                           ▼
                ┌─────────────────────────┐
                │     Vite Dev Server      │
                │   (Handles imports,      │
                │    hot module reload)    │
                └──────────┬─────────────┘
                           │
           ┌───────────────┴───────────────┐
           ▼                               ▼
┌───────────────────────┐       ┌───────────────────────┐
│  @vitejs/plugin-react │       │ @tailwindcss/vite      │
│         (SWC)         │       │   (Tailwind Plugin)    │
│ - Compiles JSX/TSX    │       │ - Scans files for      │
│ - Fast Refresh HMR    │       │   Tailwind classes     │
│ - Converts TS → JS    │       │ - Generates CSS rules  │
└──────────┬────────────┘       └──────────┬────────────┘
           │                               │
           └──────────────┬────────────────┘
                          ▼
                 ┌─────────────────────────┐
                 │    PostCSS / CSS Output │
                 │ - Autoprefixer handles  │
                 │   browser compatibility │
                 │ - Tailwind classes are │
                 │   converted to CSS      │
                 └──────────┬─────────────┘
                            ▼
                 ┌─────────────────────────┐
                 │       Browser           │
                 │ - Updated CSS + JS      │
                 │ - Fast refresh updates  │
                 │   without full reload   │
                 └─────────────────────────┘
```

---

## Key Points

1. **React plugin (SWC)** handles:

   * JSX → JS compilation
   * TypeScript compilation
   * Fast Refresh (HMR)

2. **Tailwind plugin** handles:

   * Automatically scanning your `.tsx`/`.html` files
   * Generating the necessary CSS
   * Integrates with PostCSS for autoprefixing

3. **Vite Dev Server** ties it together:

   * Hot module replacement
   * Module resolution
   * Serving dev files
