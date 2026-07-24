import { Router } from 'express';
import { applyDiscount } from '../controllers/checkoutController.js';

const router = Router();

router.post('/api/v1/checkout/apply-discount', applyDiscount);

export default router;
