# Runway AI - Deployment Guide

## Overview
Complete deployment guide for Runway AI application with backend on Railway and frontend on Vercel.

## Architecture
- **Frontend**: React + TypeScript + Tailwind CSS → Vercel
- **Backend**: Node.js + Express + PostgreSQL → Railway
- **Database**: PostgreSQL (Railway addon)
- **Payments**: Stripe
- **AI**: Claude API (Anthropic)

---

## 🚀 Backend Deployment (Railway)

### Prerequisites
1. Railway account: https://railway.app
2. GitHub repository connected to Railway
3. Domain name (optional, Railway provides subdomain)

### Step 1: Create Railway Project

1. **Login to Railway Dashboard**
2. **New Project** → **Deploy from GitHub repo**
3. **Select Repository**: `runway-ai` (backend folder)
4. **Configure Service**:
   - Name: `runway-ai-backend`
   - Branch: `main`
   - Root Directory: `/backend`

### Step 2: Add PostgreSQL Database

1. **In Railway Dashboard** → **Add Service** → **Database** → **PostgreSQL**
2. Railway will automatically provide connection variables:
   - `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`
   - These are automatically available to your app

### Step 3: Configure Environment Variables

In Railway Dashboard → **Variables** tab, add:

```bash
# Required Variables
NODE_ENV=production
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long
ANTHROPIC_API_KEY=sk-ant-your_anthropic_api_key
STRIPE_SECRET_KEY=sk_live_your_live_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_live_your_live_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_signing_secret
STRIPE_BASIC_PRICE_ID=price_basic_monthly_id_from_stripe
STRIPE_PRO_PRICE_ID=price_pro_monthly_id_from_stripe
APP_URL=https://your-frontend-domain.vercel.app

# Optional Variables
LOG_LEVEL=warn
SENTRY_DSN=your_sentry_dsn_for_backend_errors
```

### Step 4: Deploy and Run Migrations

1. **Deploy**: Railway will automatically build and deploy
2. **Run Migrations**: 
   - Go to Railway Dashboard → **Deploy** tab
   - Run command: `npm run railway:migrate`
   - Or connect via Railway CLI: `railway run npm run migrate`

### Step 5: Configure Custom Domain (Optional)

1. **Railway Dashboard** → **Settings** → **Domains**
2. **Add Custom Domain**: `api.yourdomain.com`
3. **Configure DNS**: Add CNAME record pointing to Railway URL

### Step 6: Set up Stripe Webhooks

1. **Stripe Dashboard** → **Webhooks**
2. **Add Endpoint**: `https://your-railway-domain.railway.app/api/webhooks/stripe`
3. **Select Events**:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
4. **Copy Webhook Secret** and update `STRIPE_WEBHOOK_SECRET` in Railway

---

## 🌐 Frontend Deployment (Vercel)

### Prerequisites
1. Vercel account: https://vercel.com
2. GitHub repository
3. Backend deployed and running

### Step 1: Connect to Vercel

1. **Login to Vercel Dashboard**
2. **New Project** → **Import Git Repository**
3. **Select Repository**: `runway-ai`
4. **Configure Project**:
   - Framework Preset: Vite
   - Root Directory: `.` (root)
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Step 2: Configure Environment Variables

In Vercel Dashboard → **Settings** → **Environment Variables**:

```bash
# Required Variables
VITE_API_URL=https://your-railway-backend-url.railway.app
VITE_APP_NAME=Runway AI
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_live_stripe_publishable_key
NODE_ENV=production

# Optional Variables
VITE_ENABLE_ANALYTICS=true
VITE_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
VITE_SENTRY_DSN=your_sentry_dsn_for_frontend
```

### Step 3: Configure Custom Domain (Optional)

1. **Vercel Dashboard** → **Settings** → **Domains**
2. **Add Domain**: `yourdomain.com` or `app.yourdomain.com`
3. **Configure DNS**: Follow Vercel's instructions

### Step 4: Deploy

1. **Deploy**: Vercel automatically builds and deploys on git push
2. **Test**: Visit your deployed URL and test functionality

---

## 🔧 Local Development Setup

### Backend (Terminal 1)
```bash
cd backend
cp .env.example .env
# Edit .env with your local configuration
npm install
npm run migrate  # Set up local database first
npm run dev
```

### Frontend (Terminal 2)
```bash
cd ..  # Root directory
cp .env.example .env.local
# Edit .env.local with your configuration
npm install
npm run dev
```

---

## 📋 Pre-Deployment Checklist

### Backend Checklist
- [ ] PostgreSQL database configured
- [ ] Environment variables set in Railway
- [ ] Database migrations run successfully
- [ ] Stripe webhooks configured with correct URL
- [ ] JWT_SECRET is secure (32+ characters)
- [ ] CORS origins include frontend URL
- [ ] Health check endpoint responding

### Frontend Checklist
- [ ] Environment variables set in Vercel
- [ ] API URL points to deployed backend
- [ ] Stripe publishable key is for production
- [ ] Build completes without errors
- [ ] All routes accessible
- [ ] Authentication flow works
- [ ] Payment flow works in production

### Security Checklist
- [ ] All environment variables use production values
- [ ] No sensitive data in git repository
- [ ] HTTPS enabled for all domains
- [ ] Stripe webhooks use signing secret verification
- [ ] CORS configured with specific origins
- [ ] JWT tokens have reasonable expiration
- [ ] Database connections use SSL in production

---

## 🔍 Troubleshooting

### Common Backend Issues

**Build Fails on Railway**
```bash
# Check build logs in Railway dashboard
# Ensure all dependencies in package.json
# Verify TypeScript compiles locally: npm run build
```

**Database Connection Issues**
```bash
# Railway PostgreSQL addon automatically provides connection variables
# Check Variables tab in Railway dashboard
# Test connection with: railway run npm run migrate
```

**Stripe Webhook Issues**
```bash
# Verify webhook URL is correct and accessible
# Check Stripe webhook logs in dashboard
# Ensure STRIPE_WEBHOOK_SECRET matches Stripe dashboard
# Test webhook locally with Stripe CLI: stripe listen --forward-to localhost:5000/api/webhooks/stripe
```

### Common Frontend Issues

**Build Fails on Vercel**
```bash
# Check build logs in Vercel dashboard
# Test build locally: npm run build
# Ensure all environment variables prefixed with VITE_
```

**API Calls Fail**
```bash
# Check VITE_API_URL points to deployed backend
# Verify CORS is configured in backend for frontend URL
# Check network tab in browser dev tools
```

**Authentication Issues**
```bash
# Verify JWT_SECRET matches between frontend and backend
# Check token storage in browser localStorage
# Ensure API URLs are consistent
```

### Health Checks

**Backend Health Check**
```bash
curl https://your-backend-url.railway.app/api/health
# Should return: {"status":"healthy","timestamp":"..."}
```

**Database Health Check**
```bash
# In Railway dashboard, connect to database and run:
SELECT COUNT(*) FROM users;
# Should return count of users
```

**Stripe Integration Check**
```bash
curl https://your-backend-url.railway.app/api/subscription/plans
# Should return available subscription plans
```

---

## 📊 Monitoring and Analytics

### Error Tracking (Recommended)

**Sentry Setup**
1. Create Sentry account: https://sentry.io
2. Create projects for frontend and backend
3. Add SENTRY_DSN to environment variables
4. Monitor errors in Sentry dashboard

**Railway Logging**
- View logs in Railway Dashboard → **Deploy** tab
- Set LOG_LEVEL=warn in production to reduce noise

**Vercel Analytics**
- Enable Vercel Analytics in project settings
- Monitor performance and user behavior

### Performance Monitoring

**Backend Metrics**
- Response times
- Error rates  
- Database query performance
- Memory and CPU usage (Railway dashboard)

**Frontend Metrics**
- Core Web Vitals (Vercel Analytics)
- Bundle size optimization
- API response times
- User engagement metrics

---

## 🚀 Going Live Checklist

### Pre-Launch
- [ ] All environment variables configured for production
- [ ] Database backups configured
- [ ] SSL certificates active
- [ ] Custom domains configured and working
- [ ] Stripe live mode enabled and tested
- [ ] Error tracking and monitoring set up
- [ ] Performance testing completed

### Launch Day
- [ ] DNS propagation complete
- [ ] All systems operational
- [ ] Monitoring dashboards active
- [ ] Support channels ready
- [ ] Backup and rollback plan prepared

### Post-Launch
- [ ] Monitor error rates and performance
- [ ] Verify payment processing
- [ ] Check user registration flow
- [ ] Monitor database performance
- [ ] Review and respond to user feedback

---

## 📚 Additional Resources

- [Railway Documentation](https://docs.railway.app)
- [Vercel Documentation](https://vercel.com/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Node.js Production Best Practices](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)

## 🆘 Support

For deployment issues:
1. Check this guide and troubleshooting section
2. Review platform documentation (Railway, Vercel)
3. Check application logs and error tracking
4. Test locally with production-like configuration

Your Runway AI application is now ready for production deployment! 🎉