import crypto from 'node:crypto';
import { CheckoutService } from '../services/checkoutService.js';

const service = new CheckoutService();

export async function checkout(req, res, next) {
  const requestId = req.header('x-request-id') || `req_${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`;
  const correlationId = req.header('x-correlation-id') || `corr_${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`;

  res.setHeader('x-request-id', requestId);
  res.setHeader('x-correlation-id', correlationId);

  try {
    req.log.info('checkout.request.received', {
      requestId,
      correlationId,
      userId: req.body.userId,
      cartId: req.body.cartId,
      transactionId: req.body.transactionId,
    });

    const order = await service.process(req.body, {
      requestId,
      correlationId,
      logger: req.log,
    });

    return res.status(201).json({ order, requestId, correlationId });
  } catch (error) {
    error.checkoutContext = { requestId, correlationId, ...req.body };
    return next(error);
  }
}
