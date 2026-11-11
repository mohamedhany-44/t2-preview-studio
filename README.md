# T2 Preview Studio

T2 is my personal storefront project for an Egyptian women's clothing brand. This repository's `main` branch is a review preview built with React, TypeScript, TanStack Start, Vite and Tailwind CSS. I used [Lovable](https://lovable.dev) to build the initial version.

## What you can try

- Browse 12 sample products, filter the collection, and select product variants.
- Switch between Arabic (RTL) and English (LTR) while keeping the current cart.
- Add items to the demo bag, adjust quantities, and try the `T2DEMO` discount.
- Compare shipping by governorate and see the cash-on-delivery deposit and remaining balance in EGP.
- Review draft information pages and the Instagram handoff.

The preview uses an in-memory cart and a fixture catalog. Checkout is disabled. The storefront flow does not collect customer details, create orders, reserve inventory, or process payments. Lovable Cloud integration code is present for future work. Use synthetic inputs and an isolated local environment for development and review.

## Run locally

Use Node.js 24 and Bun 1.3.14. The repository tracks `bun.lock`. On Windows, use a WSL2 Linux terminal for Alignerr sessions. Run `wsl --list --verbose` in PowerShell and confirm your distribution shows version 2.

From a terminal with access to this private GitHub repository:

```sh
git clone https://github.com/mohamedhany-44/t2-preview-studio.git
cd t2-preview-studio
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite. The demo catalog and cart run without a `.env` file. For local review, leave cloud integrations disconnected and use synthetic data.

If you configure a backend later, use an ignored local environment file or your deployment's secret store. Only browser-safe settings belong in `VITE_*` variables. Keep service-role keys and cron secrets server-side. Before connecting a database, verify that row-level security prevents anonymous access to private data.

```sh
bun run test
bun run build
bun run lint
```

The tests cover the home route and core catalog, shipping, discount and deposit calculations.

See [the development roadmap](roadmap.md) for planned work. Before any production checkout, the project needs a real catalog and inventory source, verified payment and deposit handling, fulfillment setup and finalized policies. GitHub changes on the connected branch can sync into Lovable.
