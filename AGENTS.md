# Hirance Landing Page — Agent Instructions

These instructions apply to the entire repository. Preserve existing behavior and visual identity. Treat the installed source and configuration as authoritative; verify assumptions before changing implementation.

## Repository map and current conventions

- This is a Next.js **16.2.9** App Router application. Routes, layouts, metadata, route handlers, `robots.ts`, and `sitemap.ts` live under `src/app/` (including dynamic segments such as `jobs/[slug]`). The `@/*` alias maps to `src/*`.
- The homepage is `src/app/page.tsx`; it is an async Server Component that fetches company/job data and composes sections from `src/components/sections/`, shared navigation/footer elements from `src/components/shared/`, and SEO links. Keep routes server-rendered unless interactivity requires a client boundary.
- Components are grouped by purpose under `src/components/` (`sections`, `shared`, `ui`, and feature folders such as `jobs`, `employers`, `blog`, and `legal`). Put route-specific presentation near its feature; put genuinely reused UI in the existing shared/UI locations. Follow existing kebab-case filenames, PascalCase component names, and named exports/barrels where the neighboring code does.
- Shared utilities, API clients, SEO helpers, and fonts live in `src/lib/`; app configuration and animation definitions live in `src/config/`; hooks, providers, stores, and domain types are in `src/hooks/`, `src/providers/`, `src/store/`, and `src/types/` respectively. Static assets are in `public/`.
- `src/app/layout.tsx` sets global metadata, fonts, viewport, shared providers, navbar, and background. `src/app/globals.css` is the global stylesheet and Tailwind entry point. It also defines theme variables, brand utilities, motion, and a few shared component classes. Keep global additions deliberate and minimal.
- Design tokens are defined in `globals.css`: light/dark semantic variables, brand blue (`brand-*`), violet and status colors, and radius tokens. Existing typography uses local Google Sans Flex plus Montserrat, Lora, and Geist Mono through `src/lib/fonts.ts`. Preserve the homepage's established look and these tokens; inspect the relevant page/section before extending them.
- `src/lib/utils.ts` exports `cn()` using `clsx` and `tailwind-merge`. The existing button uses Base UI React and CVA; `components.json` configures shadcn `base-nova`, React Server Components, CSS variables, Lucide icons, and the aliases. Reuse these primitives rather than making parallel implementations.
- API access is grouped in `src/lib/api/` around a shared `apiClient`; server fetching uses Next fetch cache/revalidation options. Firebase setup is in `src/lib/firebase.ts`. Keep external service details out of presentational components.
- Motion examples include Framer Motion wrappers and homepage sections; GSAP and Lenis have providers/hooks, and a Three.js scene is in `src/components/three/`. Follow the existing integration and cleanup patterns. Do not assume every installed library belongs in every page.

## Installed stack and tooling

Versions verified from `package.json` (ranges are the declared ranges): Next.js `16.2.9`, React/React DOM `19.2.4`, Tailwind CSS `^4` with `@tailwindcss/postcss`, `@base-ui/react ^1.6.0`, `shadcn ^4.12.0`, Framer Motion `^12.42.0`, GSAP `^3.15.0`, Lenis `^1.3.25`, Three.js `^0.185.0`, React Three Fiber `^9.6.1`, Drei `^10.7.7`, DotLottie React `^0.19.16`, Lucide React `^1.22.0`, CVA `^0.7.1`, `clsx ^2.1.1`, `tailwind-merge ^3.6.0`, Zustand `^5.0.15`, Firebase `^12.18.0`, `canvas-confetti ^1.9.4`, and `tw-animate-css ^1.4.0`. Dev tooling includes TypeScript `^5`, ESLint `^9`, and `eslint-config-next 16.2.9`.

- Tailwind is v4: PostCSS is configured in `postcss.config.mjs`; there is no Tailwind JS config in the project inventory. Theme and utilities are CSS-first in `src/app/globals.css`. Do not add a v3-style config or assume v3 directives.
- `next.config.ts` contains image remote patterns, package transpilation for Three/Lenis/GSAP, production console removal, strict mode, headers, and redirects. Preserve these contracts when working on config.
- TypeScript is strict, uses bundler module resolution and the `@/*` alias. ESLint uses Next core-web-vitals and TypeScript presets in `eslint.config.mjs`.
- Actual package scripts: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`. Do not invent scripts. Do not run a build unless the user asks or a specific error makes it necessary. Do not run validation commands unless requested; when requested, use the actual scripts and report precisely what ran.

## Next.js version guidance

This repository's installed Next.js version may differ from general knowledge. **Before writing or changing application code**, read the relevant guide in `node_modules/next/dist/docs/` for the API or convention involved, then follow that version's guidance and deprecation notices. Start with `node_modules/next/dist/docs/index.md`; use `01-app/01-getting-started/` and `01-app/03-api-reference/` for App Router features. Do not infer new APIs from memory. Respect async Server Components, the current App Router, and the installed React/Next integration.

## Mandatory engineering rules

- Apply clean code, separation of concerns, DRY, KISS, and SOLID where useful. Prefer composition to speculative abstraction. Keep components focused, APIs explicit, and code readable.
- Preserve existing routes, data/API contracts, SEO behavior, and working user journeys. Avoid unnecessary dependencies, broad rewrites, duplicate UI, premature optimization, and breaking changes.
- Use semantic HTML and the repository's naming, import-alias, and component conventions. Keep business/data logic separate from presentation where practical.
- Do not use `any`, `@ts-ignore`, or disable TypeScript/ESLint rules to hide a problem. If a suppression is truly needed, keep it narrow and explain why.
- Avoid excessive prop drilling; lift state or use a store only when state is genuinely shared. Never introduce global state for a local interaction.

## Brand and UI direction

Hirance is a professional hiring and recruitment platform serving employers and candidates. The experience must feel trustworthy, clear, human, polished, and consistent with the existing homepage. Use the homepage as the reference for styling and section rhythm; inspect it before introducing a new pattern. Keep copy short, specific, and natural. Make calls to action clear.

- Preserve current brand colors, fonts, imagery, and design language. Do not invent a new brand direction without a concrete product reason and inspection of current tokens/assets.
- Keep hierarchy clear through typography, alignment, contrast, and whitespace. Use a consistent content width and section alignment. Avoid oversized headings, clutter, excessive cards, decorative effects, and needless gradients/shadows/borders.
- Do not add chips/badges above section titles. Use cards only where they clarify distinct content or actions; do not make every section a card grid.
- Maintain concise content and a professional tone. Avoid generic, repetitive, AI-sounding copy and unsupported product claims.
- Reuse existing shared components and Base UI/shadcn primitives where appropriate. Keep controls visually consistent, including hover, focus, active, disabled, and loading states.

## Tailwind and CSS

- Tailwind utilities are the primary styling method. Use the existing CSS variables/theme tokens for shared colors, typography, and radii. Keep global CSS limited to genuinely global tokens, resets, and reusable patterns; do not create a stylesheet for a one-off component.
- Prefer standard responsive utilities and spacing scales, fluid sizing (`clamp()` where useful), flexible width constraints, and intrinsic/aspect-ratio sizing. Prefer `min-h-dvh` over `100vh` for viewport-height layouts. Avoid fixed content heights and hardcoded pixel values unless technically required; do not use arbitrary values when a token or utility works.
- Use inline styles only for runtime values that cannot reasonably be expressed with classes. Avoid `!important`, important modifiers, repeated CSS, deeply nested conditional class expressions, and gratuitous arbitrary classes.
- Use `cn()` for conditional/merged Tailwind classes. Use CVA for a component with a real set of variants, not for a single static style.
- Ensure dark mode and light mode remain coherent wherever the component participates in both. Do not add a new CSS token or utility that duplicates an existing one.

## Component and rendering architecture

- Default to Server Components. Add `'use client'` only for browser APIs, local state, event handlers, or client-only libraries; keep each client boundary as small as possible. Do not turn a route or whole page client-side merely to support one interactive leaf.
- Use `next/link` for internal navigation. Use route `metadata` exports or `generateMetadata` in route files and the existing `pageMetadata()` helper where suitable. Keep metadata generation server-side.
- Keep component props small and predictable. Extract repeated patterns only after they are genuinely repeated; do not create abstractions that obscure simple sections.
- For client effects, subscriptions, timers, observers, and external instances, provide complete cleanup. Avoid effects for values that can be derived during render.
- Zustand is available and already used by feature stores. Use local React state for local UI; use Zustand only for state shared across distant client components or workflows. Keep stores feature-scoped and avoid duplicated/derived state.
- Keep Firebase and API integration behind `src/lib/` or feature-level data hooks. Do not expose secrets in client code; only public values belong in `NEXT_PUBLIC_*` variables.

## Responsive layout

Use mobile-first Tailwind breakpoints and intentionally adapt each layout for narrow and wide viewports. Account for small phones, standard phones, tablets, small laptops, desktop, and large desktop. Stack or reorder content where useful; do not just shrink desktop compositions.

- Avoid fixed widths that cause overflow. Check long labels, forms, menus, navigation, media, and floating banners at narrow widths.
- Keep images/media proportional and controls comfortably usable by touch. Ensure mobile navigation and dialogs remain operable.
- Before calling UI work complete, inspect responsive behavior using available project-approved methods. **Do not open or use a browser** in this project; report any visual checks that could not be performed instead of claiming them.

## Animation and media

- Prefer CSS transitions for simple state changes. Use Framer Motion for component-level motion; use GSAP only for complex timelines or scroll-driven sequences. Do not animate the same interaction with multiple libraries.
- Use Lenis only when it improves the experience and preserve normal keyboard/touch scrolling. Use Three.js/R3F only when 3D materially helps; dynamically load expensive scenes when appropriate. Use DotLottie for a suitable lightweight animation. Avoid decorative background motion by default.
- Respect `prefers-reduced-motion` (Framer Motion's `useReducedMotion` is already used in the hero). Reduce or remove nonessential motion, including CSS animations and scroll effects. Never make content visibility depend on animation completion.
- Animate compositor-friendly properties where practical, avoid layout shifts, and provide stable media dimensions/posters. Clean up animation contexts, frames, listeners, and observers on unmount.
- Use `next/image` for raster images when it provides optimization value. Provide accurate alt text for informative imagery and empty alt text for decoration. Use the configured remote image hosts only; update configuration only when a required trusted host is established.

## Accessibility

Target WCAG 2.2 AA wherever applicable. Use semantic landmarks and controls, a logical heading hierarchy, descriptive link text, and accessible names for icon-only controls. Preserve visible keyboard focus and complete keyboard operation for menus, dialogs, dropdowns, and forms. Prefer native or existing accessible Base UI/shadcn controls over custom interaction primitives.

- Maintain sufficient text/control contrast; do not convey meaning through color alone. Associate form labels and errors programmatically, use appropriate input types, and announce dynamic status when needed.
- Supply meaningful alt text for informative images; use `alt=""` for decorative imagery. Hide decorative icons from assistive technology.
- Respect reduced motion, avoid keyboard traps, and ensure focus handling when opening/closing overlays.

## Performance and SEO

- Protect Core Web Vitals (LCP, INP, CLS): minimize client JavaScript and hydration, avoid unnecessary rerenders, reserve media space, optimize above-the-fold assets/fonts, and lazy-load below-the-fold media when appropriate. Do not load heavy 3D or animation code on routes that do not use it.
- Use Next image/font capabilities appropriately and preserve configured font subsets/weights unless there is a specific need. Avoid loading large assets or libraries for small effects.
- Keep important page content server-rendered and indexable. Every public route should have accurate, unique title/description metadata, canonical URL where applicable, and social metadata. Use the root metadata in `src/app/layout.tsx`, `src/config/site.ts`, and `src/lib/seo/page-metadata.ts` consistently; Next metadata merges can be shallow, so preserve complete Open Graph/Twitter objects when overriding them.
- Maintain semantic headings, descriptive internal links, and useful image alternatives. Add JSON-LD only where the data is accurate and relevant. Keep `src/app/robots.ts` and `src/app/sitemap.ts` aligned with actual indexable routes; do not generate doorway pages or unsupported SEO copy.
- Preserve route-specific SEO helpers and data-driven job/blog metadata. Avoid duplicate metadata and avoid putting essential SEO content only in client-rendered UI.

## Code completion and validation

For implementation tasks, inspect the affected route, shared patterns, configuration, and relevant installed Next.js guide first. Review changes for responsive behavior, accessibility, error/loading/empty states, metadata, and regression risk. Use only commands defined in `package.json`; do not run a build unless asked or a concrete error requires it. Do not use a browser. Do not claim checks that were not run. If asked to validate, use `npm run lint` for linting and report any limitation or error accurately.

## Workflow preferences

- Do not redesign existing UI or alter established patterns without a clear reason. Keep the site clean, professional, concise, and human.
- Do not use a browser.
- Do not run a build unless the user asks or an error makes it necessary.
- Avoid repeated Git diff checks; inspect diffs when the task is specifically about Git/GitHub or a final review is needed to ensure the requested scope.
- For documentation-only tasks, do not modify application code, dependencies, configuration, or UI.
