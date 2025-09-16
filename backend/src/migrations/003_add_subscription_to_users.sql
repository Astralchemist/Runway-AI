-- Migration: Add subscription fields to users table
-- Created: $(date)
-- Description: Adds Stripe subscription tracking fields to users

ALTER TABLE users ADD COLUMN IF NOT EXISTS stripe_customer_id VARCHAR(255);
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_plan VARCHAR(50) DEFAULT 'free';
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_status VARCHAR(50) DEFAULT 'inactive';
ALTER TABLE users ADD COLUMN IF NOT EXISTS stripe_subscription_id VARCHAR(255);
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_current_period_start TIMESTAMP WITH TIME ZONE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_current_period_end TIMESTAMP WITH TIME ZONE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_cancel_at_period_end BOOLEAN DEFAULT false;

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_stripe_customer_id ON users(stripe_customer_id);
CREATE INDEX IF NOT EXISTS idx_users_subscription_plan ON users(subscription_plan);
CREATE INDEX IF NOT EXISTS idx_users_subscription_status ON users(subscription_status);
CREATE INDEX IF NOT EXISTS idx_users_stripe_subscription_id ON users(stripe_subscription_id);

-- Add constraint to ensure valid subscription plans
ALTER TABLE users ADD CONSTRAINT IF NOT EXISTS chk_subscription_plan 
    CHECK (subscription_plan IN ('free', 'basic', 'pro'));

-- Add constraint to ensure valid subscription statuses
ALTER TABLE users ADD CONSTRAINT IF NOT EXISTS chk_subscription_status 
    CHECK (subscription_status IN ('inactive', 'active', 'past_due', 'canceled', 'unpaid', 'incomplete'));

-- Update existing users to have 'free' plan
UPDATE users SET subscription_plan = 'free', subscription_status = 'active' WHERE subscription_plan IS NULL;