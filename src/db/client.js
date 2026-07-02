import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_KEY;

export const db = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

export function expectRows(result, operation) {
  if (result.error) {
    const error = new Error(`Database operation failed: ${operation}`);
    error.cause = result.error;
    throw error;
  }
  return result.data;
}
