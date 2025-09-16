import express from 'express';
import SubscriptionController from '../controllers/subscriptionController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();
const subscriptionController = new SubscriptionController();

// GET /api/subscription/plans - Get available subscription plans (no auth required)
router.get('/plans', (req, res) => {
  subscriptionController.getPlans(req, res);
});

// All other routes require authentication
router.use(authMiddleware);

// POST /api/subscription/create-checkout-session - Create Stripe checkout session
router.post('/create-checkout-session', (req, res) => {
  subscriptionController.createCheckoutSession(req, res);
});

// GET /api/subscription/current - Get current user subscription
router.get('/current', (req, res) => {
  subscriptionController.getCurrentSubscription(req, res);
});

// POST /api/subscription/cancel - Cancel subscription at period end
router.post('/cancel', (req, res) => {
  subscriptionController.cancelSubscription(req, res);
});

// POST /api/subscription/reactivate - Reactivate canceled subscription
router.post('/reactivate', (req, res) => {
  subscriptionController.reactivateSubscription(req, res);
});

// GET /api/subscription/portal - Create customer portal session
router.get('/portal', (req, res) => {
  subscriptionController.createCustomerPortal(req, res);
});

export default router;