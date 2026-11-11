# T2 development roadmap

The current baseline is a bilingual storefront with a fixture catalog, in-memory bag and disabled checkout. The work below can use sample data and run locally.

| Order | Work | How to verify it |
| --- | --- | --- |
| 1 | Add a browser test for collection filters, variant selection, quantity changes, locale switching and the bag summary. | A shopper can add a variant in Arabic, switch to English and keep the same line and total. The purchase button stays disabled. |
| 2 | Improve checkout preview feedback for missing governorate and invalid discount codes. Keep estimates and payment choices clear in both languages. | Test Cairo and Giza, discount apply and removal, totals below EGP 150 and an empty bag. Verify the displayed deposit plus remaining balance equals the demo total. |
| 3 | Extract bag controls and order summary from the large cart component. Reuse the existing calculation functions and keep demo fixtures behind the catalog boundary. | Existing calculation tests and the browser flow pass with the same totals, translations and navigation. |
| 4 | Check keyboard order, visible focus, translated accessible names, RTL layout and contrast. | Complete the browse-to-bag flow with a keyboard in both locales and verify the mobile layout. |
| 5 | Record a mobile performance baseline for the collection and a product detail page. Address the largest measured rendering or transfer cost. | Compare before and after under the same viewport and throttling settings, and keep the browser flow green. |

Production integrations are a separate milestone. Keep checkout disabled during this work and use synthetic inputs with no live payment or customer systems.

For each change, run `bun run test`, `bun run build`, and `bun run lint` from a clean install. Record the browser, viewport, and locale for manual checks. Before enabling checkout, use a separate test backend to verify anonymous and cross-account access restrictions, duplicate payment callbacks, and failed payment recovery.
