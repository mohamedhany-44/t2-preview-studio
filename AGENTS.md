<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Storefront architecture
- Keep review catalog fixtures behind the storefront catalog adapter, separate from eventual Shopify data; demo items must never become production products.
- Keep language, filters, variants in cart and checkout preview choices in a shared in-memory provider around the route outlet; navigation/language changes preserve state without authoritative order or payment storage.
- Store all visual styling and semantic color tokens in the global design system; garment SVGs are explicitly illustrative demo assets, not merchandise photography.
- Checkout remains disabled until Shopify and a verified payment/deposit flow are configured; do not create server orders or collect customer details in the review preview.
- The independent Cloudflare preview must run without Lovable Cloud or Supabase credentials. The old backend is retained unchanged; a read-only check on 2026-10-16 found no public application tables, auth users, storage buckets or objects. Do not reconnect or delete that backend as part of frontend changes.
- Use the original logo at public/images/t2-logo.png. Do not restore Lovable-only /__l5e/ asset URLs.
- Keep review deployments noindex with checkout disabled until real Shopify catalog, authoritative totals and deposit verification have been tested. Store payment secrets only in the deployment platform, never in client code or Git.
