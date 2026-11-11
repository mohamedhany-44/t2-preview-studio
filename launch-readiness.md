# T2 review and payment readiness

Reviewed: 2026-10-21. Additional product entry is deferred by the owner.

## Verified current preview

All 14 existing deployed browser checks passed across desktop and mobile: Arabic/English, search, local logo, product photos and linked colors, variant selection, cart quantities, Cairo/Giza shipping, EGP150 deposit calculations, sold-out products and direct information-page navigation. These checks exercise the preview, not real payment processing.

There are 18 owner-supplied color listings: eight ready listings and ten out-of-stock listings. Checkout is disabled; no customer data or orders are collected. Returns and privacy pages remain unfinished.

## Owner requirement

Automatically verify the EGP150 COD deposit before confirming an order or releasing it for shipping. The deposit is part of the full order total, including shipping. For example, total EGP1000 means EGP150 paid now and EGP850 collected by the courier. Full online payment collects EGP1000.

## Provider and Shopify decision

Paymob is a candidate, not a selected or connected provider. Its documentation lists Egyptian mobile wallets including Vodafone Cash and server-to-server payment notifications. Enabled methods depend on the merchant account. Approval, charges, settlement, refunds and the exact fixed-deposit workflow need confirmation before implementation.

The official InstaPay public site describes consumer transfers; this review did not establish a documented public merchant notification API for personal InstaPay transfers. Keep automatic InstaPay verification unconfirmed until an approved provider or bank supplies documented support. Wallet acceptance through a gateway is different from a personal wallet transfer.

Shopify's documented native partial-payment feature is restricted to Shopify Plus. This does not establish compatibility of a Basic store with fixed EGP150 deposits, wallet payments and a courier-collected balance. Validate a supported deposit app/provider combination with the headless storefront before choosing it or spending money. A generic Shopify payment plugin alone does not prove the deposit requirement works.

## Proposed behavior after a compatible integration is confirmed

1. Obtain authoritative products, availability, shipping and totals from the order backend.
2. Create one uniquely identified order/payment attempt for either the full total or the COD deposit.
3. Keep the order pending while payment is incomplete. Hosted checkout collects payment details.
4. Verify the provider notification's authenticity, currency, amount, merchant and order association on the server. Process repeated notifications only once.
5. After confirmed collection, record the paid amount and remaining courier balance. Do not mark the entire COD order fully paid after its deposit.
6. Release to fulfillment only after required verification. Set courier COD to total minus confirmed payments.
7. Failures, refunds, cancellations and delayed callbacks must not release an unpaid order.

The exact Shopify payment/order representation remains a design gate. Do not create a fake deposit product or report a successful browser redirect, screenshot or customer checkbox as payment proof.

## Needed next

- Provider name and merchant approval status; never request secrets in chat.
- Confirmation of supported mobile wallets, any official InstaPay/IPN method, and fixed-deposit compatibility.
- Owner decision on any fees or Shopify subscription changes after reviewing actual terms.
- Business/contact details and final operational rules for customer-facing policies.

No live payment integration, paid app installation, subscription activation or checkout enabling was performed during this review.

## Primary references

- Paymob methods and integration overview: https://developers.paymob.com/paymob-docs/developers/quicklink-apis/overview
- Paymob transaction callbacks: https://developers.paymob.com/paymob-docs/manage-callback/transaction-callbacks
- Shopify partial payments: https://help.shopify.com/en/manual/payments/partial-payments
- Official InstaPay site: https://www.instapay.eg/?lang=en
