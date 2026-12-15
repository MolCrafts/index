# molcrafts-index

[![CI](https://img.shields.io/github/actions/workflow/status/MolCrafts/index/test.yml?label=CI)](https://github.com/MolCrafts/index/actions/workflows/test.yml)
[![License](https://img.shields.io/badge/license-BSD--3--Clause-blue)](LICENSE)

molcrafts-index is the source of <https://molcrafts.org>, the MolCrafts
website. It is a single-page application written in TypeScript with React,
styled with Tailwind CSS and built by Rsbuild into static files. Cloudflare
Pages serves the homepage and the formulation pilot page.

The website exists to state what MolCrafts builds and how to work with it, for
two readers: researchers in molecular and materials R&D who need to see what
the open-source software does and where a piece of work starts, and partners
who need to see how to use the tools, build together or deploy in-house. The
product names, descriptions and repository links shown on the page, the
`llms.txt` index and the prerendered HTML are generated from the same catalog
and copy modules in `src/lib`, so that the public description of a project is
written once and the generated files cannot drift from the page. Product
documentation is not part of this site; it is served from
<https://docs.molcrafts.org>.

## Building molcrafts-index

Node.js 22.12 or later is required (`.node-version` selects Node.js 22). No
lockfile is committed, so dependencies are installed with `npm install`.

```bash
git clone https://github.com/MolCrafts/index.git
cd index
npm install
npm run dev
```

`npm run dev` serves the site with live reload at the local address it prints.
The checks that CI runs are:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run build` runs Rsbuild and then `scripts/postbuild.ts`, which writes the
Open Graph image, the prerendered HTML and `llms.txt` into `dist/`.
`npm run preview` serves that directory locally.

## Deployment

The deployed artifact is the `dist/` directory, published as a static site on
Cloudflare Pages. The files under `public/` are copied into it unchanged:
`_redirects` holds the permanent redirects that Cloudflare Pages applies before
the application loads, next to `robots.txt` and `sitemap.xml`. The repository
contains no deployment workflow.

Two build-time variables are read. Both are inlined into the client bundle and
must not hold secrets:

- `PUBLIC_GA_ID`: A Google Analytics 4 measurement ID. When it is unset, no
  tracker is emitted.
- `PUBLIC_FORCE_FULL_MOTION`: Set to `false` to make animation follow the
  visitor's reduced-motion setting. Any other value, or none, plays the
  animation in every build.

[`.env.example`](.env.example) is the template for a local `.env`; the
deployed site takes the same keys from the Pages project settings.

## Example

A project is added to the site as one record in
[`src/lib/packages.ts`](src/lib/packages.ts), which gives its repository under
the MolCrafts organization and the install command that has been verified
against the package registry, or `null` with a note when nothing is published:

```typescript
export const PACKAGE_INSTALL: Record<string, PackageInstall> = {
  molpy: { command: "pip install molcrafts-molpy", repo: "molpy" },
  atomiverse: {
    command: null,
    note: "Preparing release — build from source for now.",
    repo: "Atomiverse",
  },
};
```

The matching entry in `PRODUCT_SLUGS` in
[`src/lib/routes.ts`](src/lib/routes.ts) and three lines in
[`public/_redirects`](public/_redirects) send `molcrafts.org/<slug>` to that
repository:

```text
/molpy    https://github.com/MolCrafts/molpy    301
/molpy/   https://github.com/MolCrafts/molpy    301
/molpy/*  https://github.com/MolCrafts/molpy    301
```

## Capabilities

- Routes
  - `/`: The homepage, a sequence of seven screens: hero, about, solutions,
    assist, applications, collaboration and trust
  - `/pilot/`: The formulation pilot scope, prior areas of work and email contact
  - `/<product-slug>`: A redirect to the project's GitHub repository, for the
    thirteen slugs in `PRODUCT_SLUGS`; applied by Cloudflare Pages from
    `_redirects` and repeated by the client-side router
  - Any other path: A not-found page, built as `404.html` so that the host
    answers with status 404
- Content
  - Product catalog: Application and infrastructure projects with a role, a
    one-line description, an accent colour and a publication status
  - Languages: English, Chinese and Swedish; the stored choice is used first,
    then the browser language, then English
  - Themes: Light and dark
  - Line art: Homepage drawings whose geometry is computed in
    `src/lib/home/art`, including a minimum-energy path that
    `scripts/generate-continuity-path.ts` solves ahead of time
- Build output
  - Open Graph image: 1200 × 630 PNG rendered with Satori and resvg
  - Prerendered HTML: Document language, canonical link, title and metadata,
    and the English homepage text placed in the root element for crawlers
    that do not execute JavaScript
  - `llms.txt`: A plain-text index of the homepage statements and the product
    catalog
  - Structured data: schema.org JSON-LD on the homepage
- Analytics
  - Google Analytics 4 page views, reported on each client-side route change
    and only when `PUBLIC_GA_ID` is set

## Documentation

- [`PRODUCT.md`](PRODUCT.md): The purpose of the site, its readers, the
  positioning and the constraints on its copy and design
- [`docs/homepage-visual-motion-spec.md`](docs/homepage-visual-motion-spec.md):
  The rules for the homepage line art and its motion (in Chinese)
- [`docs/homepage-messaging-change-spec.md`](docs/homepage-messaging-change-spec.md):
  The specification of the homepage copy (in Chinese)
- [Issue tracker](https://github.com/MolCrafts/index/issues)

## Directory organization

- [`src`](src): The application: `App.tsx` (the client-side router),
  `components` (the homepage sections and interface primitives), `lib` (the
  catalog, the copy in three languages, routes and line-art geometry) and
  `styles` (the Tailwind entry and brand tokens)
- [`scripts`](scripts): Build-time generators run after the bundle: Open Graph
  image, prerendered HTML and `llms.txt`
- [`public`](public): Static files copied into the build: `_redirects`,
  `robots.txt` and `sitemap.xml`
- [`tests`](tests): Unit tests of the catalog, the routes, the paging, the
  line-art geometry and the style tokens, run by Rstest
- [`docs`](docs): Design specifications of the homepage

## Contributing

Changes are submitted as pull requests against the `dev` branch of
<https://github.com/MolCrafts/index>. The pre-commit hooks in
`.pre-commit-config.yaml` run the lint and the type check, and the `test`
workflow runs the lint, the type check, the unit tests and the production
build on every push and pull request.

## License

molcrafts-index is distributed under the [BSD 3-Clause License](LICENSE).
