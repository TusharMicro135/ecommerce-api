import * as Sentry from '@sentry/node';

if (!process.env.SENTRY_DSN) {
  throw new Error('Set SENTRY_DSN for the checkout-api Sentry project before running this seed.');
}

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  release: 'ecommerce-api@2.18.4',
  environment: 'production',
});

const occurredAt = '2026-06-17T09:02:18.487Z';
const requestId = 'req_7f3a91e2b4c84f01';
const correlationId = 'corr_9b42c1a77e3d4aa8';
const transactionId = 'chk_01JY7FQH8W4ZS9M2N6KT3A5C8R';
const traceId = 'f5db0bff4fc14a0ba0ddfe9ddeffbb08';

Sentry.captureEvent({
  message: "TypeError: Cannot read properties of null (reading 'percentage')",
  level: 'error',
  timestamp: Date.parse(occurredAt) / 1000,
  transaction: 'POST /api/v1/checkout',
  release: 'ecommerce-api@2.18.4',
  environment: 'production',
  platform: 'node',
  user: {
    id: '7d0c6c3c-13f7-4df9-854c-8f31b09d9f42',
    email: 'priya.shah+prodtest@acme.example',
    ip_address: '203.0.113.42',
  },
  tags: {
    service: 'checkout-api',
    region: 'ap-south-1',
    request_id: requestId,
    correlation_id: correlationId,
    transaction_id: transactionId,
    discount_code: 'SAVE20',
    jira_issue: 'AC-4',
  },
  request: {
    method: 'POST',
    url: 'https://api.acme.example/api/v1/checkout',
    headers: {
      'content-type': 'application/json',
      'x-request-id': requestId,
      'x-correlation-id': correlationId,
    },
    data: {
      cartId: 'cart_01JY7FP9VVT9W1K6T63Q2JEXWQ',
      userId: '7d0c6c3c-13f7-4df9-854c-8f31b09d9f42',
      discountCode: 'SAVE20',
      paymentMethodId: 'pm_card_visa_4242',
      currency: 'INR',
      transactionId,
    },
  },
  breadcrumbs: [
    { timestamp: Date.parse('2026-06-17T08:55:21.110Z') / 1000, category: 'auth', level: 'info', message: 'user.login.success', data: { session_id: 'sess_01JY7FNRQ7VDK5T7ZWKQJMBWM4' } },
    { timestamp: Date.parse('2026-06-17T08:58:20.410Z') / 1000, category: 'cart', level: 'info', message: 'cart.loaded', data: { cart_id: 'cart_01JY7FP9VVT9W1K6T63Q2JEXWQ', item_count: 3, subtotal_paise: 549900 } },
    { timestamp: Date.parse('2026-06-17T08:58:31.002Z') / 1000, category: 'discount', level: 'info', message: 'discount.client_accepted', data: { code: 'SAVE20', source: 'cached-campaign-config' } },
    { timestamp: Date.parse('2026-06-17T09:02:18.487Z') / 1000, category: 'http', level: 'info', message: 'checkout.request.received', data: { request_id: requestId, correlation_id: correlationId } },
    { timestamp: Date.parse('2026-06-17T09:02:18.503Z') / 1000, category: 'cart', level: 'info', message: 'cart.validation.completed', data: { duration_ms: 31 } },
    { timestamp: Date.parse('2026-06-17T09:02:18.548Z') / 1000, category: 'discount', level: 'warning', message: 'discount.lookup.empty', data: { code: 'SAVE20', active_only: true, rows: 0 } },
    { timestamp: Date.parse('2026-06-17T09:02:18.671Z') / 1000, category: 'http', level: 'error', message: 'checkout.request.failed', data: { status: 500, duration_ms: 184 } },
  ],
  contexts: {
    checkout: {
      cart_id: 'cart_01JY7FP9VVT9W1K6T63Q2JEXWQ',
      payment_id: 'pay_01JY7FQJ4SMN6H8Q2RKE5A0W9D',
      discount_code: 'SAVE20',
      lookup_result: null,
      cart_subtotal_paise: 549900,
      payment_started: false,
      order_created: false,
    },
    session: {
      id: 'sess_01JY7FNRQ7VDK5T7ZWKQJMBWM4',
      started_at: '2026-06-17T08:55:21.110Z',
      last_seen_at: occurredAt,
      status: 'active',
    },
    trace: {
      trace_id: traceId,
      span_id: '8e2a4cb91cf446de',
      operation: 'http.server',
    },
    runtime: {
      name: 'node',
      version: '22.12.0',
    },
  },
  exception: {
    values: [
      {
        type: 'TypeError',
        value: "Cannot read properties of null (reading 'percentage')",
        mechanism: { type: 'generic', handled: true },
        stacktrace: {
          frames: [
            { filename: '/srv/ecommerce-api/src/controllers/checkoutController.js', function: 'checkout', lineno: 23, colno: 26, in_app: true },
            { filename: '/srv/ecommerce-api/src/services/checkoutService.js', function: 'CheckoutService.process', lineno: 45, colno: 57, in_app: true, context_line: 'const discountAmount = cart.subtotal_paise * (discount.percentage / 100);' },
          ],
        },
      },
    ],
  },
});

await Sentry.flush(5000);
console.log(JSON.stringify({ seeded: true, requestId, correlationId, transactionId, timestamp: occurredAt }));
