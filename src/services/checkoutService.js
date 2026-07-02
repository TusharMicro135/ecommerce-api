import { CartRepository } from '../repositories/cartRepository.js';
import { DiscountRepository } from '../repositories/discountRepository.js';
import { PaymentService } from './paymentService.js';
import { OrderService } from './orderService.js';

export class CheckoutService {
  constructor({
    carts = new CartRepository(),
    discounts = new DiscountRepository(),
    payments = new PaymentService(),
    orders = new OrderService(),
  } = {}) {
    this.carts = carts;
    this.discounts = discounts;
    this.payments = payments;
    this.orders = orders;
  }

  async process(input, context) {
    const {
      cartId,
      userId,
      discountCode,
      paymentMethodId,
      transactionId,
    } = input;

    const cart = await this.carts.findActiveById(cartId, userId);
    this.carts.validate(cart);

    const discount = discountCode
      ? await this.discounts.findActiveByCode(discountCode)
      : { percentage: 0 };

    context.logger.info('discount.lookup.completed', {
      code: discountCode,
      found: Boolean(discount),
      requestId: context.requestId,
      correlationId: context.correlationId,
    });

    // INTENTIONAL BUG FOR AC-4 / QA REPRODUCTION LAB.
    // findActiveByCode() returns null when SAVE20 is inactive.
    // This dereference throws TypeError before payment and order creation.
    const discountAmount = cart.subtotal_paise * (discount.percentage / 100);

    const payment = await this.payments.authorize({
      userId,
      cartId,
      transactionId,
      amount: cart.subtotal_paise - discountAmount,
      paymentMethodId,
      requestId: context.requestId,
      correlationId: context.correlationId,
    });

    return this.orders.create({
      userId,
      cartId,
      transactionId,
      subtotal: cart.subtotal_paise,
      discountAmount,
      paymentId: payment.id,
    });
  }
}
