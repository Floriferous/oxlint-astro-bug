# oxlint-astro-bug

Tiny monorepo repro for Astro content typing mismatch:

- `pnpm sync` passes
- `pnpm check` passes (`astro check` reports 0 errors)
- `pnpm lint:types` fails with `typescript-eslint/no-unsafe-*` errors in `apps/web/src/pages/rss.xml.ts` where `getCollection(...)` is treated as `any`

## Run

```bash
pnpm install
pnpm sync
pnpm check
pnpm lint:types
```

## Expected repro signal

`pnpm lint:types` reports many errors such as:

- `typescript-eslint(no-unsafe-assignment)` on `const posts = await getCollection('blog', ...)`
- `typescript-eslint(no-unsafe-member-access)` on `post.data.*`

while `pnpm check` remains clean.
