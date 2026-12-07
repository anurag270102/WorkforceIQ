# WorkforceIQ frontend

The frontend is a React, TypeScript, and Vite application. It uses Tailwind CSS for styling,
React Router for client-side routes, Axios for API calls, and React Hot Toast for notifications.

## Getting started

```sh
npm install
npm run dev
```

For a fresh checkout, run `npm --prefix backend install` from the repository root to install
Husky and configure the shared hooks in `.husky/`.

Run `npm run lint`, `npm run format:check`, and `npm run build` before opening a pull request.
The root-level Husky pre-commit hook checks staged frontend files and builds the backend.
Before pushing, also run the backend type-check and build.

## Source layout

- `src/app/` contains application setup and routing.
- `src/config/` contains application configuration and route constants.
- `src/components/` contains reusable atoms, molecules, organisms, pages, and templates.
- `src/context/` contains shared React context providers.
- `src/hooks/` contains shared React hooks.
- `src/services/api/` contains the API client and endpoint calls.
- `src/utils/` contains shared utility functions.
- `src/styles/` contains global styles and Tailwind entry points.
- Add `src/types/` and `src/assets/` as shared types or local assets are introduced.

The global toast container is mounted in `src/app/App.tsx`; trigger notifications with
`toast.success()` or `toast.error()` from `react-hot-toast`. Route pages live in
`src/components/pages/`, and reusable UI belongs in the appropriate component layer.
The shared Axios client sends the selected language in the `Accept-Language` request header.
The app loader is the lazy-route fallback and respects reduced-motion preferences.
English and Gujarati messages are stored in `src/config/locales/en.json` and `gu.json`. They share
the backend's `common`, `errors`, and `validation` fields, with frontend-specific strings under
`ui`. Language constants and selection logic are in `src/config/language.ts`; the dashboard
selection persists in local storage.
The shared Axios client uses `VITE_API_BASE_URL`, defaulting to `http://localhost:3000`.
Copy `.env.example` to `.env.local` to override it. Copy `.env.example` to `.env.local` to set it.
