# landing-vue3

Landing page project built with Vue 3 and Vuetify.

## Stack

- Vue 3
- Vuetify 3
- Vue Router 4
- Pinia
- TypeScript + Vite

## Setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Environment variables

```env
VITE_API_BASE_URL=https://api.example.com
VITE_CONTACT_ENDPOINT=/contact
```

The contact form sends `POST` request to:

`$VITE_API_BASE_URL$VITE_CONTACT_ENDPOINT`

## Scripts

- `pnpm dev` — run dev server
- `pnpm build` — type-check and build
- `pnpm preview` — preview production build
- `pnpm typecheck` — run TypeScript checks
