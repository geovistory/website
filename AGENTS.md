# AGENTS.md

## Project Overview
`geovistory.org` — the public portal for Geovistory, a Virtual Research Environment that publishes Humanities & Social Science research data as Linked Open Data. It is a **Next.js 12 Pages-Router app in TypeScript** (React 17), rendering UI through the **`@geovistory/design-system-web`** package (Stencil/Ionic web components: `<ion-*>`, `<geov-entity>`, `<geov-explorer>`, `<geov-yasgui>`, `<geov-carousel>`). The app owns no database: all content is fetched at build/request time from remote SPARQL endpoints on `sparql.geovistory.org`.

## Commands
Package manager: **npm** (`.npmrc` sets `engine-strict=true`, `legacy-peer-deps=true`). Engines: `node >=18`, `npm >=7`. The Dockerfile builds on `node:18-alpine` and CI (`01-dockerize`, `03-release`) sets `node-version: '18'`; there is no `.nvmrc`, so pin Node 18 locally yourself.

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Next.js dev server on http://localhost:3000 |
| `npm run build` | Production build (`output: "standalone"`) |
| `npm start` | Serve a prior production build |
| `npm run lint` | `next lint` (config: `next/core-web-vitals`) |
| `npm run storybook` | Storybook on http://localhost:6006 (statics from `./public`) |
| `npm run build-storybook` | Static Storybook build → `storybook-static` |
| `npm run copy:icons` | Runs `.build/copy-icons.js` |

There is **no test runner and no `typecheck` script** configured. To type-check manually: `npx tsc --noEmit` (valid because `tsconfig.json` sets `noEmit: true`).

Verified baseline on `main`: `npx tsc --noEmit` passes with zero errors; `npm run lint` exits 0 but emits **12 pre-existing warnings** (`react-hooks/exhaustive-deps` in `FamilyTree.component.tsx`, plus `import/no-anonymous-default-export` across 11 `*.stories.tsx`). Both commands therefore pass — do not try to clear those unrelated warnings as a side effect of your change.

Docker: `docker build -t geovistory-website .` then `docker run -d -p 3000:3000 geovistory-website` (see README).

## Architecture & Key Entry Points
**Data flow:** SPARQL endpoint → web component fetches triples → component renders HTML → HTML string is server-rendered into the page → fetched triples are lifted into page props for SEO meta tags.

The site is driven by a single registry, **`lib/projectParams.ts`** (`projectsParams: ProjectParams[]`). Each entry declares a project's `geovID` (the integer that selects its endpoint), names, `description`, `preferredClasses`, `featured`/`listed`, and feature flags (`sparqlLinkEnabled`, `searchLinkEnabled`, `ontoExplorerLinkEnabled`, `sparklisLinkEnabled`, `teiLinkEnabled`, `hasPage`). Endpoint URLs follow `https://sparql.geovistory.org/api_v1_project_<geovID>` (community data uses `api_v1_community_data`; OBJECTive uses a custom host).

Most important files:
- `lib/projectParams.ts` — the project registry + `projectParamsToNavbarProps()`. Most changes start here.
- `lib/projectHomePages/projectHomePageMap.ts` — maps `geovID` → bespoke React home page component.
- `lib/projectEntityPages/entityPageMap.ts` and `getStaticPropsMap.ts` — optional per-project entity page/props overrides.
- `lib/projectEntityPages/_default/` — `DefaultEntityPage.tsx` + `defaultGetStaticProps.tsx`, used when no override exists.
- `lib/serverRender.tsx` — the core SSR helper (see Gotchas).
- `middleware.ts` — rewrites/redirects all `/resource/*` requests.
- `pages/api/resource/[entityId].tsx` + `lib/getRdf.tsx` + `lib/rdfSyntaxes.ts` — RDF content negotiation.
- `components/layouts/` — `DefaultPage`, `ProjectPageLayout`, `ProjectNavbar`, `ProjectFooter`.
- `components/project-specific/` — hand-built layouts for the Processetti and Urban Biographies projects.
- `pages/project/[geov_id]/` — dynamic routes: `index.tsx`, `search.tsx`, `sparql.tsx`, `page/[entityId].tsx`.

Rendering strategy per route:
- `getStaticProps` + `getStaticPaths` for project homes and project listings (`revalidate: 86400`).
- `getStaticProps` with `revalidate: 10` or `fallback: 'blocking'` for entity pages (on-demand).
- `getServerSideProps` where input varies per request (`/search`, `/page/[entityId]`, project search).

## Conventions & Common Tasks
- **Add a project:** append an entry to `projectsParams` in `lib/projectParams.ts`. It then appears on `/projects` (`listed: true`) and the homepage carousel (`featured: true`). Add a bespoke home page component under `lib/projectHomePages/<slug>/<slug>.tsx` and register it in `projectHomePageMap.ts`; otherwise `/project/<geovID>` renders "Project not found".
- **Add a project home page component:** type it as `NextPage<ProjectPageProps>`, wrap children in `<ProjectPageLayout {...props.projectPageLayout}>`, read `props.params` for the registry entry.
- **Add a plain page:** create `pages/<name>.tsx` with a `GetStaticProps` returning a `defaultPage: DefaultPageProps` prop; pass it to `<DefaultPage>`.
- **Naming:** `components/elements/*.component.tsx`, `components/layouts/*.component.tsx`, CSS Modules co-located as `*.module.css` imported via `import styles from './x.module.css'`.
- **Web components:** Ionic/Geov elements are lowercase JSX tags; they are registered globally by `defineCustomElements()` in `pages/_app.tsx`. Use `ref` callbacks to set imperative properties (`preferredItems`, `plugins`, `queryTabs`, `images`).
- **Storybook:** add a colocated `*.stories.tsx`; `.storybook/main.js` picks up `components/**/*.stories.tsx` and `stories/**/*.stories.tsx`.
- **SPARQL strings:** often written as a multi-line template with `.split('\n').map(trim).filter(...).join(' ')` to compact them (see `lib/projectEntityPages/ampi/ampiGetStaticProps.tsx`).
- Keep new pages consistent with existing meta handling: set `headTitle`, `headOgDescription`, `headOgImage` in the page props object.

## Gotchas & Constraints
- **Environment variables** (read via `process.env`, no committed values): `NEXT_PUBLIC_GEOV_URI_REGEX`, `NEXT_PUBLIC_GEOV_URI_REPLACE`. Both default to `''` when unset, so URI rewriting is silently a no-op locally. No `.env.local` exists in the repo (`.gitignore` excludes `.env*.local`); the Dockerfile explicitly deletes `.env.local` before building.
- **`middleware.ts` intercepts every `/resource/:path*` request.** If the `Accept` header matches a known RDF syntax it is rewritten to `/api/resource/...` (RDF response); otherwise it redirects to `/page/:id`, or `/project/:p/page/:id` when `?p=<geovID>` is present. Requests to these paths without a matching syntax header still get redirected.
- **`lib/serverRender.tsx` is load-bearing.** It renders React → HTML, hydrates through the Stencil renderer to collect `doc.__STENCIL_DATA__`, strips `undefined` values recursively, then re-parses with `happy-dom` to split body/head. It **throws** `"SSR data is undefined"` when a component fetches nothing — this fails the page build/request. Entity pages therefore depend on the endpoint returning data for that ID.
- **Caching is inconsistent on purpose:** listings revalidate in 86400s, entity pages in 10s, and some entity routes are `getServerSideProps`. Changing one route's strategy affects SEO and load time.
- `pages/page/[entityId].tsx` contains a commented-out `getStaticProps`/`getStaticPaths` block; the live implementation uses `getServerSideProps`. Do not "clean up" the dead block without confirming intent.
- **Entity pages are not pre-generated at build time.** `pages/project/[geov_id]/page/[entityId].tsx` declares a single hardcoded path (`/project/924033/page/i836507`) and relies on `fallback: 'blocking'`, so every other entity ID is rendered on demand at request time and cached per that route's `revalidate`. Adding an ID to `getStaticPaths` is therefore not required for an entity page to work, and a slow/unreachable SPARQL endpoint shows up as a slow first request rather than a build failure.
- `next.config.js` redirects `/resources` → `/documentation` and `/project/591` → `/processetti`. Two page trees live under hand-written top-level directories rather than the dynamic route: `pages/processetti/` (ANR Processetti) and `pages/ce237e301411506ac8d264344c72ed1767c17d403053da43042d977d399e818d/` (Urban Biographies, named by a content hash rather than a slug).
- `package-lock.json`, `next-env.d.ts`, and `storybook-static/` are generated or lock-managed — do not edit by hand.
- Text files in `pages/` and `components/` contain some mojibake (non-UTF-8 characters, e.g. Italian accented text). Preserve existing bytes when editing; avoid re-encoding whole files.
- CI (`.github/workflows/`) is triggered per PR (`01-dockerize`), by manual dispatch for `03-release` (semver bump) and `02-deploy` (dev/stag, requires a git tag and runs `.scripts/main-not-ahead-of.sh`). No test stage exists, so `npm run lint` is the only automated quality gate.