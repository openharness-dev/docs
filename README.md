# OpenHarness docs

The documentation at [docs.openharness.tech](https://docs.openharness.tech), built with [Fumadocs](https://fumadocs.dev) (Next.js, static export).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

- Pages are MDX files in `content/docs/`; each folder's `meta.json` sets the sidebar order.
- Components available in pages without imports: `Callout`, `Cards`/`Card`, `Tabs`/`Tab`, `Steps`/`Step`, `Accordions`/`Accordion`, `TypeTable` (see `components/mdx.tsx`).
- Pushing to `staging` publishes [docs.staging.openharness.tech](https://docs.staging.openharness.tech); pushing to `main` publishes the live site (`.github/workflows/deploy.yml`).
