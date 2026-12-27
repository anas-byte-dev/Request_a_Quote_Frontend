# AI Tools Usage Disclosure

In line with the GetMyServ assessment guidelines, here is a clear and honest summary of how AI tools were used on this project.

## Where AI Assistance Was Used
- **Scaffolding & boilerplate**: Setting up the Next.js, Express, Prisma, TypeScript, and Jest configurations.
- **Drafting implementation**: Generating initial versions of routes, controllers, input validators, error middleware, Prisma schema/seed script, React components, and responsive CSS.
- **Debugging & edge cases**: Identifying and fixing blank-string budget parsing (`Number("   ") === 0`), adding explicit `413 Payload Too Large` handling for bodies >100kb, upgrading `next` from `15.2.4` to `15.2.9`, and adding a `12s` `AbortController` timeout in `frontend/lib/api.ts`.
- **UI refinement**: Integrating the official GetMyServ SVG logo (`getmyserv.com/icon.svg`), aligning brand green (`#019424`), adding loading skeletons, and adding lightweight CSS transitions with `prefers-reduced-motion` support.
- **Testing & documentation**: Expanding Jest + Supertest suites to 20 tests across 4 files (including isolated Prisma error simulations), drafting the READMEs, and organizing local study notes.

## Developer Verification
- Connected Supabase PostgreSQL, applied Prisma migration `20261227200625_init`, and seeded 6 sample UAE requests with real quotes.
- Tested live request creation, persistence after refresh, category filtering, and error responses.
- Ran TypeScript build (`backend`), Next.js production build (`frontend`), and all **20/20** automated Jest tests.
- Reviewed the codebase to keep it simple, maintainable, and explainable in a technical interview.
