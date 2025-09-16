import { Request, Response } from 'express';
import stripe, { WEBHOOK_EVENTS, getPlanByPriceId } from '../config/stripe';
import UserModel from '../models/User';

class WebhookController {
  // POST /api/webhooks/stripe
  async handleStripeWebhook(req: Request, res: Response): Promise<void> {
    const sig = req.headers['stripe-signature'] as string;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!webhookSecret) {
      console.error('Stripe webhook secret not configured');
      res.status(500).json({ error: 'Webhook secret not configured' });
      return;
    }

    let event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      res.status(400).json({ error: 'Webhook signature verification failed' });
      return;
    }

    try {
      await this.processWebhookEvent(event);
      res.json({ received: true });
    } catch (error) {
      console.error('Webhook processing failed:', error);
      res.status(500).json({ error: 'Webhook processing failed' });
    }
  }

  private async processWebhookEvent(event: any): Promise<void> {
    console.log(`Processing webhook event: ${event.type}`);

    switch (event.type) {
      case WEBHOOK_EVENTS.CHECKOUT_SESSION_COMPLETED:
        await this.handleCheckoutSessionCompleted(event.data.object);
        break;

      case WEBHOOK_EVENTS.CUSTOMER_SUBSCRIPTION_CREATED:
        await this.handleSubscriptionCreated(event.data.object);
        break;

      case WEBHOOK_EVENTS.CUSTOMER_SUBSCRIPTION_UPDATED:
        await this.handleSubscriptionUpdated(event.data.object);
        break;

      case WEBHOOK_EVENTS.CUSTOMER_SUBSCRIPTION_DELETED:
        await this.handleSubscriptionDeleted(event.data.object);
        break;

      case WEBHOOK_EVENTS.INVOICE_PAYMENT_SUCCEEDED:
        await this.handleInvoicePaymentSucceeded(event.data.object);
        break;

      case WEBHOOK_EVENTS.INVOICE_PAYMENT_FAILED:
        await this.handleInvoicePaymentFailed(event.data.object);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
  }

  private async handleCheckoutSessionCompleted(session: any): Promise<void> {
    console.log('Handling checkout session completed:', session.id);
    
    const userId = session.metadata?.userId;
    const planType = session.metadata?.planType;

    if (!userId) {
      console.error('No userId in checkout session metadata');
      return;
    }

    // Get the subscription details
    if (session.subscription) {
      const subscription = await stripe.subscriptions.retrieve(session.subscription);
      await this.updateUserSubscription(userId, subscription, planType);
    }
  }

  private async handleSubscriptionCreated(subscription: any): Promise<void> {
    console.log('Handling subscription created:', subscription.id);
    
    const userId = subscription.metadata?.userId;
    const planType = subscription.metadata?.planType;

    if (!userId) {
      console.error('No userId in subscription metadata');
      return;
    }

    await this.updateUserSubscription(userId, subscription, planType);
  }

  private async handleSubscriptionUpdated(subscription: any): Promise<void> {
    console.log('Handling subscription updated:', subscription.id);
    
    // Find user by subscription ID
    const user = await this.findUserBySubscriptionId(subscription.id);
    if (!user) {
      console.error('User not found for subscription:', subscription.id);
      return;
    }

    // Determine plan type from subscription items
    const planType = this.getPlanTypeFromSubscription(subscription);
    
    await this.updateUserSubscription(user.id, subscription, planType);
  }

  private async handleSubscriptionDeleted(subscription: any): Promise<void> {
    console.log('Handling subscription deleted:', subscription.id);
    
    // Find user by subscription ID
    const user = await this.findUserBySubscriptionId(subscription.id);
    if (!user) {
      console.error('User not found for subscription:', subscription.id);
      return;
    }

    // Downgrade user to free plan
    await UserModel.updateSubscription(user.id, {
      subscription_plan: 'free',
      subscription_status: 'canceled',
      stripe_subscription_id: null,
      subscription_current_period_start: null,
      subscription_current_period_end: null,
      subscription_cancel_at_period_end: false
    });
  }

  private async handleInvoicePaymentSucceeded(invoice: any): Promise<void> {
    console.log('Handling invoice payment succeeded:', invoice.id);
    
    if (invoice.subscription) {
      const subscription = await stripe.subscriptions.retrieve(invoice.subscription);
      const user = await this.findUserBySubscriptionId(subscription.id);
      
      if (user) {
        // Update subscription status to active
        await UserModel.updateSubscription(user.id, {
          subscription_status: 'active',
          subscription_current_period_start: new Date(subscription.current_period_start * 1000),
          subscription_current_period_end: new Date(subscription.current_period_end * 1000)
        });
      }
    }
  }

  private async handleInvoicePaymentFailed(invoice: any): Promise<void> {
    console.log('Handling invoice payment failed:', invoice.id);
    
    if (invoice.subscription) {
      const user = await this.findUserBySubscriptionId(invoice.subscription);
      
      if (user) {
        // Update subscription status to past_due
        await UserModel.updateSubscription(user.id, {
          subscription_status: 'past_due'
        });
      }
    }
  }

  private async updateUserSubscription(userId: string, subscription: any, planType?: string): Promise<void> {
    // Determine plan type if not provided
    if (!planType) {
      planType = this.getPlanTypeFromSubscription(subscription);
    }

    const subscriptionData = {
      subscription_plan: planType as 'basic' | 'pro',
      subscription_status: subscription.status,
      stripe_subscription_id: subscription.id,
      subscription_current_period_start: new Date(subscription.current_period_start * 1000),
      subscription_current_period_end: new Date(subscription.current_period_end * 1000),
      subscription_cancel_at_period_end: subscription.cancel_at_period_end || false
    };

    await UserModel.updateSubscription(userId, subscriptionData);
  }

  private getPlanTypeFromSubscription(subscription: any): string {
    // Get the price ID from the subscription items
    if (subscription.items && subscription.items.data.length > 0) {
      const priceId = subscription.items.data[0].price.id;
      const planInfo = getPlanByPriceId(priceId);
      if (planInfo) {
        return planInfo.type.toLowerCase();
      }
    }

    return 'basic'; // Default fallback
  }

  private async findUserBySubscriptionId(subscriptionId: string): Promise<any> {
    try {
      const query = `
        SELECT id, email, name, stripe_customer_id, subscription_plan, subscription_status,
               stripe_subscription_id, subscription_current_period_start, subscription_current_period_end,
               subscription_cancel_at_period_end, created_at, updated_at
        FROM users
        WHERE stripe_subscription_id = $1
      `;

      const db = require('../config/database').default;
      const result = await db.query(query, [subscriptionId]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding user by subscription ID:', error);
      return null;
    }
  }
}

export default WebhookController;