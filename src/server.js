import express from 'express';
import * as Sentry from '@sentry/node';
import { checkout } from './controllers/checkoutController.js';
import checkoutRouter from './routes/checkout.js';

const app = express();
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  release: 'ecommerce-api@2.4.0',
  environment: process.env.NODE_ENV || 'production',
  tracesSampleRate: 1.0,
});

app.use(express.json());
app.use((req, _res, next) => {
  req.log = console;
  next();
});

app.post('/api/v1/checkout', checkout);
app.use(checkoutRouter);

app.use((error, req, res, _next) => {
  Sentry.withScope((scope) => {
    const ctx = error.checkoutContext || {};
    scope.setUser({ id: ctx.userId });
    scope.setTags({
      service: 'checkout-service',
      transaction_id: ctx.transactionId,
      request_id: ctx.requestId,
      correlation_id: ctx.correlationId,
    });
    scope.setContext('checkout', ctx);
    Sentry.captureException(error);
  });

  req.log.error('checkout.request.failed', {
    error: error.message,
    ...error.checkoutContext,
  });
  res.status(500).json({ code: 'CHECKOUT_INTERNAL_ERROR', requestId: error.checkoutContext?.requestId });
});

app.listen(process.env.PORT || 3000);
