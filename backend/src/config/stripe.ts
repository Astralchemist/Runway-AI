import Stripe from 'stripe';

// Initialize Stripe with secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
});

// Subscription plans configuration
export const SUBSCRIPTION_PLANS = {
  BASIC: {
    name: 'Basic Plan',
    priceId: process.env.STRIPE_BASIC_PRICE_ID || 'price_basic_monthly',
    amount: 79_00, // $79.00 in cents
    currency: 'usd',
    interval: 'month',
    features: [
      'Up to 1,000 transactions per month',
      'Basic AI analysis',
      'Monthly reports',
      'Email support'
    ],
    limits: {
      transactions: 1000,
      analysis: 10
    }
  },
  PRO: {
    name: 'Pro Plan',
    priceId: process.env.STRIPE_PRO_PRICE_ID || 'price_pro_monthly',
    amount: 149_00, // $149.00 in cents
    currency: 'usd',
    interval: 'month',
    features: [
      'Unlimited transactions',
      'Advanced AI analysis with predictions',
      'Real-time insights',
      'Weekly & monthly reports',
      'Priority email support',
      'API access',
      'Custom categories'
    ],
    limits: {
      transactions: -1, // unlimited
      analysis: -1 // unlimited
    }
  }
} as const;

export type PlanType = keyof typeof SUBSCRIPTION_PLANS;

// Helper function to get plan by price ID
export function getPlanByPriceId(priceId: string): { type: PlanType; plan: typeof SUBSCRIPTION_PLANS[PlanType] } | null {
  for (const [type, plan] of Object.entries(SUBSCRIPTION_PLANS)) {
    if (plan.priceId === priceId) {
      return { type: type as PlanType, plan };
    }
  }
  return null;
}

// Helper function to format price for display
export function formatPrice(amount: number, currency: string = 'usd'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount / 100);
}

// Stripe webhook configuration
export const WEBHOOK_EVENTS = {
  CHECKOUT_SESSION_COMPLETED: 'checkout.session.completed',
  INVOICE_PAYMENT_SUCCEEDED: 'invoice.payment_succeeded',
  INVOICE_PAYMENT_FAILED: 'invoice.payment_failed',
  CUSTOMER_SUBSCRIPTION_CREATED: 'customer.subscription.created',
  CUSTOMER_SUBSCRIPTION_UPDATED: 'customer.subscription.updated',
  CUSTOMER_SUBSCRIPTION_DELETED: 'customer.subscription.deleted',
} as const;

export default stripe;