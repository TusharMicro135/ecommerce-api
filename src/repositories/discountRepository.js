import { db, expectRows } from '../db/client.js';

export class DiscountRepository {
  async findActiveByCode(code, at = new Date()) {
    if (!code) return null;

    const result = await db
      .from('discounts')
      .select('id, code, percentage, min_cart_paise, user_message')
      .eq('code', code.toUpperCase())
      .eq('is_active', true)
      .lte('valid_from', at.toISOString())
      .gte('valid_until', at.toISOString())
      .maybeSingle();

    // An inactive or out-of-window code is represented by null.
    // Callers must handle the null case before reading discount fields.
    return expectRows(result, 'discount.findActiveByCode');
  }
}
