# Stripe Payment Integration Setup Guide

## Overview
Complete Stripe subscription integration with $79/month Basic and $149/month Pro plans, including checkout sessions, webhooks, and customer portal.

## Prerequisites

1. **Stripe Account**: Create account at https://stripe.com
2. **Database Migration**: Run the subscription migration
3. **Environment Variables**: Configure Stripe keys

## Step 1: Stripe Dashboard Setup

### Create Products and Prices

1. **Login to Stripe Dashboard**: https://dashboard.stripe.com

2. **Create Products**:
   ```
   Product 1: Runway AI Basic
   - Description: Basic AI-powered financial analysis
   - Recurring price: $79.00 monthly
   
   Product 2: Runway AI Pro  
   - Description: Advanced AI analysis with unlimited features
   - Recurring price: $149.00 monthly
   ```

3. **Copy Price IDs**:
   - After creating products, copy the `price_xxxxx` IDs
   - Update your `.env` file with these IDs

### Configure Webhooks

1. **Go to Webhooks** in Stripe Dashboard
2. **Add Endpoint**: `https://yourdomain.com/api/webhooks/stripe`
3. **Select Events**:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated` 
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`

4. **Copy Webhook Secret**: Save the `whsec_xxxxx` signing secret

## Step 2: Environment Configuration

Update your `.env` file:

```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_signing_secret_here
STRIPE_BASIC_PRICE_ID=price_basic_monthly_id_from_stripe
STRIPE_PRO_PRICE_ID=price_pro_monthly_id_from_stripe

# App Configuration  
APP_URL=http://localhost:3000  # Update for production
```

## Step 3: Database Migration

Run the subscription fields migration:

```bash
cd backend
npm run migrate
```

This adds subscription fields to the users table:
- `stripe_customer_id`
- `subscription_plan` (free/basic/pro)
- `subscription_status` (active/inactive/past_due/canceled/etc)
- `stripe_subscription_id`
- `subscription_current_period_start/end`
- `subscription_cancel_at_period_end`

## Step 4: Install Dependencies

### Backend
```bash
cd backend
npm install stripe
```

### Frontend  
```bash
cd ..
npm install @stripe/stripe-js
```

## Step 5: Start the Application

```bash
# Backend (Terminal 1)
cd backend
npm run dev

# Frontend (Terminal 2)  
cd ..
npm run dev
```

## API Endpoints

### Subscription Management
- `GET /api/subscription/plans` - Get available plans
- `POST /api/subscription/create-checkout-session` - Create checkout
- `GET /api/subscription/current` - Get user's subscription  
- `POST /api/subscription/cancel` - Cancel subscription
- `POST /api/subscription/reactivate` - Reactivate subscription
- `GET /api/subscription/portal` - Customer portal URL

### Webhooks
- `POST /api/webhooks/stripe` - Handle Stripe events

## Testing

### Test Cards (Stripe Test Mode)
```
Success: 4242 4242 4242 4242
Decline: 4000 0000 0000 0002  
Insufficient Funds: 4000 0000 0000 9995
```

### Test Checkout Flow
1. Navigate to `/pricing`
2. Click "Upgrade Now" on Basic or Pro plan
3. Use test card to complete payment
4. Verify webhook processes subscription
5. Check user subscription status in database

### Test Webhook Locally
Use Stripe CLI to forward webhooks to local development:

```bash
# Install Stripe CLI
# Windows: Download from https://github.com/stripe/stripe-cli/releases

# Login to Stripe
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:5000/api/webhooks/stripe

# Copy webhook secret from CLI output to .env
```

## Security Considerations

### Production Setup
1. **Use Live Keys**: Replace test keys with live keys
2. **HTTPS Required**: Stripe requires HTTPS for webhooks
3. **Environment Variables**: Never commit keys to git
4. **Webhook Validation**: Always verify webhook signatures

### Database Security
- Subscription status is server-authoritative
- Client-side subscription checks are for UX only
- Always verify limits on backend before processing

## Subscription Features

### Plan Limits
```typescript
Free Plan:
- 100 transactions/month
- 3 AI analyses/month
- Basic features

Basic Plan ($79/month):
- 1,000 transactions/month  
- 10 AI analyses/month
- Monthly reports
- Email support

Pro Plan ($149/month):
- Unlimited transactions
- Unlimited AI analyses  
- Real-time insights
- Weekly & monthly reports
- Priority support
- API access
```

### Subscription Lifecycle
1. **User Registration**: Defaults to free plan
2. **Upgrade**: Creates Stripe customer and subscription
3. **Billing**: Automatic monthly recurring charges
4. **Cancellation**: Access continues until period end
5. **Reactivation**: Can reactivate before period ends
6. **Downgrade**: Reverts to free plan with limits

## Customer Portal
Users can manage their subscriptions through Stripe's hosted portal:
- Update payment methods
- Download invoices  
- Change billing address
- Cancel subscription

## Monitoring & Analytics

### Stripe Dashboard
- Revenue metrics
- Failed payments
- Customer lifecycle
- Subscription analytics

### Application Metrics
Track key metrics in your app:
- Conversion rate (free → paid)
- Churn rate
- Monthly recurring revenue (MRR)
- Customer lifetime value (CLV)

## Error Handling

### Common Issues
1. **Webhook Timeout**: Webhooks must respond within 10s
2. **Duplicate Events**: Implement idempotency
3. **Failed Payments**: Handle `invoice.payment_failed`
4. **Subscription Changes**: Process `subscription.updated`

### Error Responses
```json
{
  "error": "Descriptive error message",
  "code": "SPECIFIC_ERROR_CODE" 
}
```

## Going Live Checklist

- [ ] Test all payment flows
- [ ] Verify webhook handling
- [ ] Update to live Stripe keys
- [ ] Configure production webhook endpoint
- [ ] Test subscription limits enforcement
- [ ] Set up monitoring and alerting
- [ ] Review security configuration
- [ ] Test customer portal functionality

The Stripe integration is now complete with full subscription management, secure payment processing, and automated billing!