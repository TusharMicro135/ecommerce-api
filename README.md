# ecommerce-api

Synthetic Node.js backend used by QA to reproduce and investigate AC-4.

## Services

- `checkoutService`: cart, discount, payment, and order orchestration
- `discountRepository`: active promotion lookup
- `paymentService`: deterministic payment authorization adapter
- `orderService`: order persistence
- `db`: Supabase-style query adapter used by the sample code

The repository deliberately mirrors the production-like call chain and identifiers in Jira, Supabase, Slack, and the Sentry setup fixture. The known checkout failure is intentionally preserved for investigation-workflow testing.

Release: `ecommerce-api@2.18.4`
Environment: `prod-ap-south`
Primary exercise: Jira `AC-4`
