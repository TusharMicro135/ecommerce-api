import * as discountModel from '../models/discount.js';

export async function applyDiscount({ cartId, code, total }) {
  const normalizedCode = String(code ?? '').trim().toUpperCase();
  const discount = await discountModel.findActiveByCode(normalizedCode);
  const percentage = Number(discount.percentage);
  const discountAmount = Math.round(total * (percentage / 100));

  return {
    cartId,
    code: normalizedCode,
    percentage,
    discountAmount,
    total: total - discountAmount,
  };
}
