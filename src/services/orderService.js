import { db, expectRows } from '../db/client.js';

export class OrderService {
  async create({ userId, cartId, transactionId, subtotal, discountAmount, paymentId }) {
    const order = {
      id: `ord_${transactionId.slice(4)}`,
      user_id: userId,
      cart_id: cartId,
      transaction_id: transactionId,
      subtotal_paise: subtotal,
      discount_paise: Math.round(discountAmount),
      total_paise: Math.round(subtotal - discountAmount),
      status: 'confirmed',
      payment_id: paymentId,
    };

    return expectRows(
      await db.from('orders').insert(order).select().single(),
      'order.create',
    );
  }
}
