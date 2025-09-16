import { Request, Response } from 'express';
import stripe, { SUBSCRIPTION_PLANS, PlanType, formatPrice } from '../config/stripe';
import UserModel from '../models/User';

class SubscriptionController {
  // GET /api/subscription/plans
  async getPlans(req: Request, res: Response): Promise<void> {
    try {
      const plans = Object.entries(SUBSCRIPTION_PLANS).map(([key, plan]) => ({
        id: key.toLowerCase(),
        name: plan.name,
        price: formatPrice(plan.amount, plan.currency),
        amount: plan.amount,
        currency: plan.currency,
        interval: plan.interval,
        features: plan.features,
        priceId: plan.priceId
      }));

      res.json({
        success: true,
        data: { plans }
      });

    } catch (error) {
      console.error('Get plans error:', error);
      res.status(500).json({
        error: 'Failed to fetch subscription plans',
        code: 'FETCH_PLANS_FAILED'
      });
    }
  }

  // POST /api/subscription/create-checkout-session
  async createCheckoutSession(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const { planType } = req.body;

      if (!planType || !SUBSCRIPTION_PLANS[planType as PlanType]) {
        res.status(400).json({
          error: 'Invalid plan type',
          code: 'INVALID_PLAN'
        });
        return;
      }

      const user = await UserModel.findById(userId);
      if (!user) {
        res.status(404).json({
          error: 'User not found',
          code: 'USER_NOT_FOUND'
        });
        return;
      }

      const plan = SUBSCRIPTION_PLANS[planType as PlanType];
      
      // Create or get Stripe customer
      let customerId = user.stripe_customer_id;
      if (!customerId) {
        const customer = await stripe.customers.create({
          email: user.email,
          name: user.name,
          metadata: {
            userId: user.id,
          },
        });
        customerId = customer.id;
        
        // Update user with Stripe customer ID
        await UserModel.updateSubscription(userId, {
          stripe_customer_id: customerId
        });
      }

      // Create checkout session
      const session = await stripe.checkout.sessions.create({
        customer: customerId,
        payment_method_types: ['card'],
        billing_address_collection: 'required',
        line_items: [
          {
            price: plan.priceId,
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: `${process.env.APP_URL}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.APP_URL}/pricing?canceled=true`,
        metadata: {
          userId: user.id,
          planType: planType,
        },
        subscription_data: {
          metadata: {
            userId: user.id,
            planType: planType,
          },
        },
      });

      res.json({
        success: true,
        data: {
          sessionId: session.id,
          url: session.url
        }
      });

    } catch (error) {
      console.error('Create checkout session error:', error);
      res.status(500).json({
        error: 'Failed to create checkout session',
        code: 'CREATE_CHECKOUT_FAILED'
      });
    }
  }

  // GET /api/subscription/current
  async getCurrentSubscription(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const user = await UserModel.findById(userId);
      if (!user) {
        res.status(404).json({
          error: 'User not found',
          code: 'USER_NOT_FOUND'
        });
        return;
      }

      const limits = await UserModel.getSubscriptionLimits(userId);

      res.json({
        success: true,
        data: {
          subscription: {
            plan: user.subscription_plan,
            status: user.subscription_status,
            current_period_start: user.subscription_current_period_start,
            current_period_end: user.subscription_current_period_end,
            cancel_at_period_end: user.subscription_cancel_at_period_end
          },
          limits
        }
      });

    } catch (error) {
      console.error('Get current subscription error:', error);
      res.status(500).json({
        error: 'Failed to fetch subscription details',
        code: 'FETCH_SUBSCRIPTION_FAILED'
      });
    }
  }

  // POST /api/subscription/cancel
  async cancelSubscription(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const user = await UserModel.findById(userId);
      if (!user || !user.stripe_subscription_id) {
        res.status(404).json({
          error: 'No active subscription found',
          code: 'NO_SUBSCRIPTION'
        });
        return;
      }

      // Cancel subscription at period end
      const subscription = await stripe.subscriptions.update(
        user.stripe_subscription_id,
        {
          cancel_at_period_end: true,
        }
      );

      // Update user record
      await UserModel.updateSubscription(userId, {
        subscription_cancel_at_period_end: true
      });

      res.json({
        success: true,
        data: {
          message: 'Subscription will be canceled at the end of the current billing period',
          cancel_at_period_end: subscription.cancel_at_period_end,
          current_period_end: new Date(subscription.current_period_end * 1000)
        }
      });

    } catch (error) {
      console.error('Cancel subscription error:', error);
      res.status(500).json({
        error: 'Failed to cancel subscription',
        code: 'CANCEL_SUBSCRIPTION_FAILED'
      });
    }
  }

  // POST /api/subscription/reactivate
  async reactivateSubscription(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const user = await UserModel.findById(userId);
      if (!user || !user.stripe_subscription_id) {
        res.status(404).json({
          error: 'No subscription found',
          code: 'NO_SUBSCRIPTION'
        });
        return;
      }

      // Reactivate subscription
      const subscription = await stripe.subscriptions.update(
        user.stripe_subscription_id,
        {
          cancel_at_period_end: false,
        }
      );

      // Update user record
      await UserModel.updateSubscription(userId, {
        subscription_cancel_at_period_end: false
      });

      res.json({
        success: true,
        data: {
          message: 'Subscription has been reactivated',
          cancel_at_period_end: subscription.cancel_at_period_end
        }
      });

    } catch (error) {
      console.error('Reactivate subscription error:', error);
      res.status(500).json({
        error: 'Failed to reactivate subscription',
        code: 'REACTIVATE_SUBSCRIPTION_FAILED'
      });
    }
  }

  // GET /api/subscription/portal
  async createCustomerPortal(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(401).json({
          error: 'User not authenticated',
          code: 'NOT_AUTHENTICATED'
        });
        return;
      }

      const user = await UserModel.findById(userId);
      if (!user || !user.stripe_customer_id) {
        res.status(404).json({
          error: 'No Stripe customer found',
          code: 'NO_CUSTOMER'
        });
        return;
      }

      // Create customer portal session
      const session = await stripe.billingPortal.sessions.create({
        customer: user.stripe_customer_id,
        return_url: `${process.env.APP_URL}/dashboard`,
      });

      res.json({
        success: true,
        data: {
          url: session.url
        }
      });

    } catch (error) {
      console.error('Create customer portal error:', error);
      res.status(500).json({
        error: 'Failed to create customer portal session',
        code: 'CREATE_PORTAL_FAILED'
      });
    }
  }
}

export default SubscriptionController;