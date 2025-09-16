import express from 'express';
import WebhookController from '../controllers/webhookController';

const router = express.Router();
const webhookController = new WebhookController();

// POST /api/webhooks/stripe - Handle Stripe webhooks
// Note: This endpoint should receive raw body, not JSON parsed
router.post('/stripe', express.raw({ type: 'application/json' }), (req, res) => {
  webhookController.handleStripeWebhook(req, res);
});

export default router;