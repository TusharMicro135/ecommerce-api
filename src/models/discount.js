import { query } from '../db/index.js';

export async function findActiveByCode(code) {
  const normalizedCode = String(code ?? '').trim().toUpperCase();
  const { rows } = await query(
    `SELECT id, code, percentage
       FROM discounts
      WHERE code = $1
        AND is_active = true
        AND expires_at > now()
      LIMIT 1`,
    [normalizedCode],
  );

  return rows[0] ?? null;
}
