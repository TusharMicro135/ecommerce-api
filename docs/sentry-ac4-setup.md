# Sentry AC-4 setup handoff

The Codex Sentry integration available during lab setup was read-only and did not have a SENTRY_AUTH_TOKEN. Use this checklist to create the synthetic project and generate the event through the application code without changing the intentional bug.

## Project

- Platform: Node.js / Express
- Suggested project name and slug: checkout-api
- Environment: production
- Release: ecommerce-api@2.18.4

Set SENTRY_DSN in the service environment. src/server.js already initializes @sentry/node and captures the unhandled exception with checkout context.

## Canonical event

- Timestamp of original synthetic fixture: 2026-06-17T09:02:18.487Z (Asia/Kolkata: 2026-06-17 14:32:18.487)
- Error: TypeError: Cannot read properties of null (reading 'percentage')
- Expected frame: src/services/checkoutService.js (unsafe discount.percentage dereference)
- User ID: 7d0c6c3c-13f7-4df9-854c-8f31b09d9f42
- User email: priya.shah+prodtest@acme.example
- Session ID: sess_01JY7FNRQ7VDK5T7ZWKQJMBWM4
- Transaction ID: chk_01JY7FQH8W4ZS9M2N6KT3A5C8R
- Request ID: req_7f3a91e2b4c84f01
- Correlation ID: corr_9b42c1a77e3d4aa8
- Trace ID: f5db0bff4fc14a0ba0ddfe9ddeffbb08

## Request

POST /api/v1/checkout

Headers:
- content-type: application/json
- x-request-id: req_7f3a91e2b4c84f01
- x-correlation-id: corr_9b42c1a77e3d4aa8

Body:

    {
      "cartId": "cart_01JY7FP9VVT9W1K6T63Q2JEXWQ",
      "userId": "7d0c6c3c-13f7-4df9-854c-8f31b09d9f42",
      "discountCode": "SAVE20",
      "paymentMethodId": "pm_card_visa_4242",
      "currency": "INR",
      "transactionId": "chk_01JY7FQH8W4ZS9M2N6KT3A5C8R"
    }

## Expected breadcrumb sequence

1. user.login.success at 2026-06-17T08:55:21.110Z
2. cart.loaded for cart_01JY7FP9VVT9W1K6T63Q2JEXWQ
3. discount.client_accepted with code SAVE20 at 2026-06-17T08:58:31.002Z
4. checkout.request.received
5. cart.validation.completed (31 ms)
6. discount.lookup.empty (active-only query returned 0 rows)
7. checkout.request.failed (HTTP 500, 184 ms)

Supabase contains the matching user, session, cart, discount, payment placeholder, audit entries, and checkout_events records.
