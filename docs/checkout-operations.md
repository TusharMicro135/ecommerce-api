# Checkout operations evidence checklist

Record the following before escalating an HTTP 5xx checkout report:

- request ID (x-request-id)
- correlation ID (x-correlation-id)
- client transaction ID
- authenticated user ID and session ID
- cart ID and discount code
- application release and environment
- whether payment authorization or order persistence started

Synthetic reference case: Jira AC-4 at 2026-06-17T09:02:18.487Z.

Expected trace keys:

- transaction: chk_01JY7FQH8W4ZS9M2N6KT3A5C8R
- request: req_7f3a91e2b4c84f01
- correlation: corr_9b42c1a77e3d4aa8
- trace: f5db0bff4fc14a0ba0ddfe9ddeffbb08
