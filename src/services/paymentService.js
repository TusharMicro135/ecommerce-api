import { db, expectRows } from '../db/client.js';

export class PaymentService {
  async authorize({ userId, cartId, transactionId, amount, paymentMethodId, requestId, correlationId }) {
    const existing = await db.from('payments').select('*').eq('transaction_id', transactionId).maybeSingle();
    const prior = expectRows(existing, 'payment.findByTransaction');

    if (prior?.status === 'authorized' || prior?.status === 'captured') return prior;

    const payment = {
      id: `pay_${transactionId.slice(4)}`,
      user_id: userId,
      cart_id: cartId,
      transaction_id: transactionId,
      provider: 'stripe-sandbox',
      method_token: paymentMethodId,
      amount_paise: Math.round(amount),
      currency: 'INR',
      status: 'authorized',
      request_id: requestId,
      correlation_id: correlationId,
    };

    return expectRows(
      await db.from('payments').upsert(payment, { onConflict: 'transaction_id' }).select().single(),
      'payment.authorize',
    );
  }
}
