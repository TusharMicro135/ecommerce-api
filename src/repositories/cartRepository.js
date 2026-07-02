import { db, expectRows } from '../db/client.js';

export class CartRepository {
  async findActiveById(cartId, userId) {
    const result = await db
      .from('carts')
      .select('*, cart_items(*)')
      .eq('id', cartId)
      .eq('user_id', userId)
      .eq('status', 'active')
      .maybeSingle();

    return expectRows(result, 'cart.findActiveById');
  }

  validate(cart) {
    if (!cart) throw new Error('CART_NOT_FOUND');
    if (!cart.cart_items?.length) throw new Error('CART_EMPTY');

    const calculated = cart.cart_items.reduce(
      (sum, item) => sum + item.unit_price_paise * item.quantity,
      0,
    );

    if (calculated !== cart.subtotal_paise) {
      throw new Error('CART_TOTAL_MISMATCH');
    }
  }
}
