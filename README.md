# T2 storefront review preview

Arabic/English women's clothing storefront, migrated from the Lovable-generated project to a standalone Cloudflare Workers build. The original design and logo are preserved.

## Current status

This is a review preview, not a functioning online store. The catalog contains 18 owner-supplied color listings with real product photographs and details. Sample products and the test discount code have been removed. Search remains; filters, sorting and photo availability overlays were removed at the owner’s request. Sold-out listings remain visible with disabled bag actions. Checkout stays disabled. No orders, payments, deposit confirmations or customer accounts are created. Instagram links open the existing page; they do not send orders.

Confirmed business settings: EGP; delivery across Egypt; Cairo EGP100 and all other governorates (including Giza) EGP150; estimated 7–14 calendar days for both ready-to-ship and preorder items. COD requires an EGP150 InstaPay/Vodafone Cash deposit deducted from the order total. Online payment will collect the full total. Current payment amounts are calculations only.

## Local development

Use Node.js 22.12 or newer and pnpm 11.25.0. A frozen pnpm lockfile records the dependency versions.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

No database, Shopify, Lovable or payment credentials are needed for the review preview. The logo is included in public/images, rather than fetched through Lovable's asset service.

## Verification

```sh
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
pnpm exec wrangler deploy --dry-run
```

Browser tests run the production build locally in Cloudflare's runtime and cover desktop/mobile, Arabic/English, search/reset, required variants, Cairo/Giza shipping, COD balance, the standalone logo and disabled checkout.

To test a deployed preview instead of starting a local server, set T2_TEST_URL to its HTTPS URL before running pnpm test:e2e.

## Cloudflare review deployment

The Worker is named t2-review-preview. It does not replace an existing storefront or use a custom domain. Review pages emit noindex metadata and headers, and robots.txt disallows crawling; these settings discourage indexing, not public access. Use Cloudflare Access if the preview needs access control.

1. Sign in to your Cloudflare account with `pnpm exec wrangler login`.
2. Confirm the account with `pnpm exec wrangler whoami`.
3. Build and validate with `pnpm build` and `pnpm exec wrangler deploy --dry-run`.
4. For the first deployment, run `pnpm deploy` to create the review Worker and its workers.dev URL.
5. For subsequent non-production preview versions, run `pnpm deploy:preview` (versions upload). This does not promote the version to serve the Worker's current traffic.
6. Run the browser checks against the returned preview URL before approving it.

For deployment from Cloudflare Workers Builds, connect this repository and explicitly select the reviewed migration branch. Use `corepack enable && pnpm install --frozen-lockfile && pnpm build` as the build command and `pnpm exec wrangler deploy` as the deploy command. The default package scripts do not automatically deploy on Git pushes.

## Backend audit and rollback

A read-only inspection of the connected Lovable backend on 2026-10-16 returned zero public application tables, auth users, storage buckets and stored objects. No database was deleted, disconnected or modified. Only unused connection scaffolding and the tracked public backend environment settings were removed from this code branch.

The migration is prepared on codex/cloudflare-preview so Lovable's main branch can remain at its prior version for comparison. Do not rewrite pushed history. Keep the original Lovable project until the replacement preview is accepted. If the migration is merged later, use an ordinary revert commit to roll back.

## Before accepting real orders

- The owner has claimed tito-store-2.myshopify.com. Connect the real Shopify catalog and confirm size/color availability. Additional product entry is paused at the owner’s request.
- Configure a Shopify Storefront API connection under the owner's account. Shopify account and runtime connector credentials are not exported in this Git repository.
- Replace the local catalog adapter with Shopify data and validate cart, checkout and authoritative shipping/discount totals.
- Configure an Egypt-supported online payment provider in Shopify and complete its verification.
- Confirm the receiving InstaPay/Vodafone Cash details directly in the payment setup. Track and verify each EGP150 deposit server-side; a screenshot or client checkbox alone cannot confirm payment. Release orders to fulfillment only after verification and calculate the courier balance from the verified order total.
- Agree on the manual Bosta workflow or connect the owner's Bosta account, checking that courier COD amounts exclude already-paid deposits.
- Finalize returns and privacy policies and provide a size guide where available.
- Test successful/failed/cancelled payments, duplicate notifications, refunds and unpaid deposits using provider test tools before enabling checkout.
- Remove noindex restrictions only as part of an approved launch.

Hosting migration alone does not complete Shopify, payment onboarding or deposit verification.

## Latest review

On 2026-10-21 all 14 deployed desktop/mobile browser checks passed. The owner requires automatic verification of COD deposits. See [launch-readiness.md](launch-readiness.md) for the payment decision and remaining gates. No payment provider or order backend is connected.
