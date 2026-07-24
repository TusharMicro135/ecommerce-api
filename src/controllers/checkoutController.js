import crypto from 'node:crypto';
import { CheckoutService } from '../services/checkoutService.js';
import * as discountService from '../services/discountService.js';

const service = new CheckoutService();

function requestIds(req) {
  return {
    requestId: req.header('x-request-id') || `req_${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`,
    correlationId: req.header('x-correlation-id') || `corr_${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`,
  };
}

export async function checkout(req, res, next) {
  const { requestId, correlationId } = requestIds(req);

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

export async function applyDiscount(req, res, next) {
  const { requestId, correlationId } = requestIds(req);

  res.setHeader('x-request-id', requestId);
  res.setHeader('x-correlation-id', correlationId);

  try {
    const result = await discountService.applyDiscount({
      cartId: req.body.cartId,
      code: req.body.code ?? req.body.discountCode,
      total: Number(req.body.total ?? req.body.cartTotal),
    });
    return res.status(200).json({ ...result, requestId, correlationId });
  } catch (error) {
    error.checkoutContext = { requestId, correlationId, ...req.body };
    return next(error);
  }
}
