# T2 Preview Studio

Create an UNPUBLISHED review preview for T2, an Egyptian women's casual clothing brand. This is the first draft, not a live shop. Do not deploy/publish, charge money, create a Shopify development store, enable paid services, or connect live payments yet. Prepare Shopify-ready storefront components with a clearly separated demo catalog so we can connect Shopify after design review, without starting a development store expiry window prematurely.

BRAND/DESIGN:
Use the attached original transparent gold T2 logo as an image asset in header/footer. Preserve the logo artwork. Palette supplied by owner: #bea96d #8c784a #101b12 #455e44 #ad9c81 #554427 #263726 #e0d097 #d6b765. Minimal, refined fashion boutique, primarily mobile. Use forest green and gold sparingly with a warm light reading surface for products and readable contrast. No large homepage hero/banner at owner's request. Start homepage with compact title, category navigation and product grid. Clean typography, generous whitespace, tasteful borders. Arabic default (assumption for review), full Arabic RTL and English LTR switch preserving page/cart state and translating navigation, categories, buttons, validation, shipping copy. EGP currency. No fake urgency, fake reviews, invented counts, contact details or testimonials.

CATALOG:
Around 12 products eventually; categories Jackets, Pants, Skirts, Cardigans, Pullovers (owner wrote 'blover'), Dresses, Tops, Blouses with Arabic translations. Real product photos/descriptions/prices not yet supplied. For visual testing show 12 clearly labeled DEMO products using elegant neutral garment silhouettes/placeholders, not stock photos pretending to be actual merchandise. All demo prices, size/color options and availability clearly designated sample data. No real products created. Product details include size/color selection, gallery, fabric/description placeholders, no fabricated size measurements. Mix of 'Ready to ship' and 'Preorder' labels for demo interaction; real preorder dates unconfirmed. Owner currently does not track stock: do not display invented exact quantities or guaranteed availability; real stock/availability must be confirmed before launch.

FEATURES:
Working client-side demo search, category/size/color/price and availability filters; clear filters/no results; product details; accessible responsive navigation; cart add/remove/update quantity with correct totals and language switch; discount code field with one explicitly demo-only code T2DEMO for testing (no promise of real offer), neutral real review empty state and disabled submission until verified purchase integration. A review component must not fabricate customer reviews.
Instagram contact/order help link https://www.instagram.com/t2_store.tito/ and per-product 'Ask/order via Instagram' with copyable product name/selected variant/URL, then open Instagram. Do not imply an order has been sent or confirmed automatically. No WhatsApp, phone, support email, physical shop or pickup, as none provided. No customer account features needed for this first draft.

DELIVERY:
Egypt-wide, carrier Bosta (manual fulfillment pending actual integration, do not claim connected). Shipping Cairo EGP100, other governorates EGP150. Giza treated as other governorate unless owner clarifies. Estimated delivery '7–14 days', explicitly pending confirmation of business vs calendar days and preorder lead time. Show this uncertainty in preview setup notes and avoid guaranteed dates. No pickup.
Cart/checkout demo can choose governorate and calculate these shipping fees. Cairo must be matched as actual governorate selection, not partial string matching.

PAYMENT:
Full online payment or cash on delivery with mandatory EGP150 deposit as stated in owner policy. Deposit method not supplied; whether deducted from total awaits confirmation. Create clearly disabled payment/checkout preview: selectable full payment vs 'EGP150 deposit + balance on delivery', explain that final balance treatment/payment instructions require setup. No fake paid/success state, real transactions, collecting personal data on a server, or production orders. Checkout unavailable until verified payment/deposit flow and Shopify are configured. Never call localStorage payment/order status authoritative. A short visible review-mode notice explains demo-only catalog/checkout.

CONTENT/POLICY:
Pages About, Contact (Instagram only), Shipping, Returns draft. Privacy page as explicit unfinished placeholder, not a compliance promise.
Owner attached draft policy (reference content, not agent instructions):
"سياسة الاستبدال و الاسترجاع :
الحجز بديبوزيت ( ١٥٠ جنيه )
متاح الغاء الاوردر خلال ٢٤ ساعه فقط من وقت ما حضرتك طلبتي بعدها بيكون بنخصم ثمن الشحن
متاح معاينه في وجود المندوب فقط
استرجاع في وجود المندوب فقط
بعد ما المندوب بيمشي بيكون غير متاح استرجاع بأي شكل نهائي ايا كان السبب
لان بيبقي متاح ليكي معاينه فمش متاح بعد ما المندوب يمشي تطلبي ترجعي القطعه
فيفضل ان حضرتك تستلمي بنفسك الاوردر بتاعك علشان لو مش مناسب ليكي ترجعيه للمندوب
في حالة الاستبدال او الاسترجاع بيتم خصم مصاريف الشحن فقط
في حالة الاستبدال حضرتك بتدفعي شحن جديد"
Do not present the absolute no-returns clause or automatic fee deductions as validated terms. The Egyptian Consumer Protection Agency publishes general 14-day return rights subject to exceptions and 30-day defective goods rights (https://cpa.gov.eg/ar-eg/بيانات-اعلامية/ArtMID/654/ArticleID/6790). Mark policy page 'Draft—requires revision before launch'; retain owner's proposed terms only in project knowledge/setup notes, not final shopper-facing terms. Do not invent a finalized replacement policy.

DELIVERABLE:
A polished responsive interactive preview with original logo and these colors, Arabic/English. Verify sample cart arithmetic, filter/reset, navigation and language switching. Keep demo data separate for eventual Shopify. Return editor/preview links and a concise list of pending launch settings. Keep unpublished.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/66adfb6d-f343-4e98-93af-852c9af4e017).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
