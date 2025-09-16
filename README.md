# 🚀 Runway AI

<div align="center">

![Runway AI](build.png)

*AI-powered financial analytics platform that helps businesses track spending, analyze cash flow, and predict runway with intelligent insights.*

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=Stripe&logoColor=white)](https://stripe.com/)

</div>

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Development](#-development)
- [API Documentation](#-api-documentation)
- [Components](#-components)
- [Deployment](#-deployment)
- [Environment Variables](#-environment-variables)
- [Scripts](#-scripts)
- [Contributing](#-contributing)
- [License](#-license)

## 🎯 Overview

Runway AI is a comprehensive financial analytics platform that leverages artificial intelligence to provide businesses with actionable insights into their financial health. Built with modern web technologies, it offers real-time transaction tracking, intelligent categorization, cash flow analysis, and runway prediction to help businesses make informed financial decisions.

### Key Benefits
- **🤖 AI-Driven Insights**: Powered by advanced AI for intelligent financial analysis
- **📊 Real-time Analytics**: Live dashboards with interactive charts and metrics
- **💼 Business Intelligence**: Comprehensive reporting and forecasting tools
- **🔐 Enterprise Security**: JWT authentication with secure data handling
- **📱 Mobile-First Design**: Fully responsive interface optimized for all devices
- **⚡ High Performance**: Built with modern frameworks for optimal speed

## ✨ Features

### 🔮 AI-Powered Analytics
- **Intelligent Categorization**: Automatic expense categorization using machine learning
- **Predictive Modeling**: AI-driven cash flow predictions and runway calculations
- **Smart Recommendations**: Actionable insights to optimize financial performance
- **Pattern Recognition**: Identify spending trends and anomalies
- **Risk Assessment**: Early warning systems for potential financial issues

### 💰 Financial Management
- **Transaction Tracking**: Comprehensive transaction management with bulk import
- **Multi-Currency Support**: Handle multiple currencies with real-time conversion
- **Budget Management**: Set and track budgets across categories
- **Expense Reporting**: Detailed expense reports with customizable filters
- **Cash Flow Analysis**: Real-time cash flow monitoring and forecasting

### 📊 Data Visualization
- **Interactive Charts**: Dynamic charts using Recharts library
- **Custom Dashboards**: Personalized dashboards with drag-and-drop widgets
- **Export Capabilities**: Export data to PDF, CSV, and Excel formats
- **Real-time Updates**: Live data updates without page refresh
- **Mobile Optimization**: Touch-friendly charts optimized for mobile devices

### 🔒 Security & Authentication
- **JWT Authentication**: Secure token-based authentication system
- **Role-Based Access**: Granular permissions and user roles
- **Data Encryption**: End-to-end encryption for sensitive financial data
- **Audit Trails**: Comprehensive logging and audit capabilities
- **GDPR Compliance**: Data protection and privacy compliance

### 🎨 User Experience
- **Modern UI/UX**: Clean, intuitive interface designed for productivity
- **Dark/Light Theme**: Toggle between dark and light modes
- **Accessibility**: WCAG 2.1 compliant with keyboard navigation
- **Progressive Loading**: Optimized loading with skeleton screens
- **Offline Support**: Basic offline functionality with service workers

## 🛠 Tech Stack

### Frontend
- **⚛️ React 19** - Latest React with concurrent features
- **🔷 TypeScript** - Type-safe development
- **⚡ Vite** - Lightning-fast build tool and dev server
- **🎨 Tailwind CSS** - Utility-first CSS framework
- **📊 Recharts** - Composable charting library
- **🧭 React Router** - Declarative routing
- **💳 Stripe.js** - Payment processing integration

### Backend
- **🟢 Node.js** - JavaScript runtime
- **🚂 Express** - Fast, unopinionated web framework
- **🔷 TypeScript** - Server-side type safety
- **🐘 PostgreSQL** - Robust relational database
- **🔐 JWT** - JSON Web Token authentication
- **💳 Stripe** - Payment processing and subscriptions
- **🔒 bcrypt** - Password hashing

### AI & External Services
- **🧠 AI API** - Advanced financial analysis and insights
- **💰 Stripe** - Payment processing and billing
- **☁️ Railway** - Backend deployment platform
- **▲ Vercel** - Frontend deployment platform

### Development Tools
- **📋 ESLint** - Code linting and formatting
- **🔧 PostCSS** - CSS processing
- **🏗️ TypeScript Compiler** - Type checking
- **📦 npm** - Package management

## 📁 Project Structure

```
runway-ai/
├── 🔙 backend/                    # Node.js API Server
│   ├── src/
│   │   ├── controllers/           # Request handlers & business logic
│   │   ├── models/               # Database models & schemas
│   │   ├── routes/               # API route definitions
│   │   ├── services/             # Business logic & external APIs
│   │   ├── middleware/           # Auth, validation & error handling
│   │   ├── config/               # Database & service configurations
│   │   ├── migrations/           # Database schema migrations
│   │   └── server.ts             # Express application entry point
│   ├── Dockerfile               # Docker containerization
│   ├── railway.json            # Railway deployment config
│   └── package.json            # Backend dependencies
│
├── 🎨 src/                       # React Frontend Application
│   ├── components/              # Reusable UI Components
│   │   ├── forms/              # Form components (Input, Button, etc.)
│   │   ├── table/              # Table & data display components
│   │   ├── ui/                 # Base UI components (Modal, Toast, etc.)
│   │   ├── Header.tsx          # Main navigation header
│   │   ├── Footer.tsx          # Site footer
│   │   ├── Navbar.tsx          # Primary navigation
│   │   └── ...                 # Other reusable components
│   │
│   ├── pages/                  # Route-level components
│   │   ├── Home.tsx            # Landing page
│   │   ├── AuthPage.tsx        # Authentication (login/register)
│   │   ├── PricingPage.tsx     # Pricing & subscription plans
│   │   ├── FeaturesPage.tsx    # Product features showcase
│   │   ├── AboutPage.tsx       # About us page
│   │   └── ContactPage.tsx     # Contact information
│   │
│   ├── dashboard/              # Dashboard Application
│   │   ├── layouts/            # Dashboard layout components
│   │   └── pages/              # Dashboard-specific pages
│   │       ├── DashboardOverview.tsx  # Main dashboard
│   │       ├── UploadPage.tsx         # File upload interface
│   │       ├── AnalyticsPage.tsx      # Analytics & reports
│   │       ├── ReportsPage.tsx        # Financial reports
│   │       ├── SettingsPage.tsx       # User settings
│   │       └── ModelsPage.tsx         # AI model management
│   │
│   ├── contexts/               # React Context Providers
│   │   ├── AuthContext.tsx     # Authentication state
│   │   ├── ThemeContext.tsx    # Theme management
│   │   └── ModalContext.tsx    # Modal state management
│   │
│   ├── hooks/                  # Custom React Hooks
│   │   ├── useApi.ts           # API interaction hook
│   │   ├── useToast.ts         # Toast notification hook
│   │   ├── usePerformance.ts   # Performance monitoring
│   │   └── useIntersectionObserver.ts  # Intersection observer
│   │
│   ├── services/               # External Service Integrations
│   │   ├── apiService.ts       # API client configuration
│   │   └── authService.ts      # Authentication service
│   │
│   ├── utils/                  # Utility Functions
│   │   ├── formatters.ts       # Data formatting utilities
│   │   └── apiUtils.ts         # API helper functions
│   │
│   ├── App.tsx                 # Root application component
│   ├── main.tsx                # Application entry point
│   └── vite-env.d.ts          # Vite type definitions
│
├── 🛠️ scripts/                   # Automation Scripts
│   └── setup-env.sh            # Environment setup script
│
├── 📄 Configuration Files
│   ├── package.json            # Project dependencies & scripts
│   ├── tsconfig.json           # TypeScript configuration
│   ├── vite.config.ts          # Vite build configuration
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   ├── postcss.config.js       # PostCSS configuration
│   ├── eslint.config.js        # ESLint configuration
│   └── vercel.json             # Vercel deployment config
│
└── 📚 Documentation
    ├── README.md               # Project documentation (this file)
    ├── DEPLOYMENT.md           # Deployment guide
    └── LICENSE                 # MIT license
```

## 💰 Pricing Plans

| Plan | Price | Transactions | AI Analyses | Features |
|------|-------|-------------|-------------|----------|
| **🆓 Free** | $0/month | 100/month | 3/month | Basic dashboard, manual categorization |
| **💼 Basic** | $79/month | 1,000/month | 10/month | AI categorization, monthly reports, email support |
| **🚀 Pro** | $149/month | Unlimited | Unlimited | Real-time insights, advanced analytics, priority support, custom integrations |

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v8.0.0 or higher) - Comes with Node.js
- **PostgreSQL** (v13.0 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/)

### 📦 Quick Setup

#### Option 1: Automated Setup (Recommended)
```bash
# Clone the repository
git clone https://github.com/your-username/runway-ai.git
cd runway-ai

# Run automated setup script (Linux/Mac)
chmod +x scripts/setup-env.sh
./scripts/setup-env.sh

# Follow the prompts to configure your environment
```

#### Option 2: Manual Setup
```bash
# Clone the repository
git clone https://github.com/your-username/runway-ai.git
cd runway-ai

# Install frontend dependencies
npm install

# Setup backend
cd backend
cp .env.example .env
npm install
npm run build

# Return to root and setup frontend environment
cd ..
cp .env.example .env.local
```

### 🔧 Configuration

#### 1. Database Setup
Create a PostgreSQL database for the application:
```sql
-- Connect to PostgreSQL as superuser
CREATE DATABASE runway_ai;
CREATE USER runway_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE runway_ai TO runway_user;
```

#### 2. Environment Variables
Update the environment files with your configuration:

**Backend (`backend/.env`)**:
```bash
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=runway_user
DB_PASSWORD=your_secure_password
DB_NAME=runway_ai

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# AI Service
AI_API_KEY=your_ai_api_key

# Payment Processing
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Application
NODE_ENV=development
PORT=5000
```

**Frontend (`.env.local`)**:
```bash
# API Configuration
VITE_API_URL=http://localhost:5000

# Payment Processing
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Application
VITE_APP_NAME=Runway AI
VITE_APP_VERSION=1.0.0
```

### 🏃‍♂️ Development

#### 1. Database Migration
```bash
cd backend
npm run migrate
npm run seed  # Optional: Add sample data
```

#### 2. Start Development Servers
```bash
# Terminal 1 - Backend API
cd backend
npm run dev

# Terminal 2 - Frontend Application
cd ..
npm run dev
```

#### 3. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api-docs (if Swagger is configured)

### 🧪 Testing

Run the test suites to ensure everything is working correctly:
```bash
# Frontend tests
npm run test

# Backend tests
cd backend
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:coverage
```

## 🌍 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete production deployment guide.

### 🚀 Quick Deploy Options

#### Option 1: Vercel + Railway (Recommended)
```bash
# Deploy frontend to Vercel
vercel --prod

# Deploy backend to Railway
# Push to GitHub and connect Railway to your repository
```

#### Option 2: Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d

# Or build individual services
docker build -t runway-ai-frontend .
docker build -t runway-ai-backend ./backend
```

#### Option 3: Manual VPS Deployment
```bash
# Setup production environment
npm run build
cd backend && npm run build

# Use PM2 for process management
pm2 start ecosystem.config.js
```

## 📚 API Documentation

### Authentication Endpoints
```
POST   /api/auth/register     # User registration
POST   /api/auth/login        # User login
POST   /api/auth/logout       # User logout
GET    /api/auth/profile      # Get user profile
PUT    /api/auth/profile      # Update user profile
```

### Transaction Endpoints
```
GET    /api/transactions      # Get all transactions
POST   /api/transactions      # Create new transaction
PUT    /api/transactions/:id  # Update transaction
DELETE /api/transactions/:id  # Delete transaction
POST   /api/transactions/upload  # Bulk upload transactions
```

### Analytics Endpoints
```
GET    /api/analytics/overview     # Dashboard overview
GET    /api/analytics/cashflow     # Cash flow analysis
GET    /api/analytics/runway       # Runway prediction
GET    /api/analytics/categories   # Spending by category
POST   /api/analytics/ai-insights  # AI-powered insights
```

### Payment Endpoints
```
POST   /api/payments/create-subscription  # Create Stripe subscription
POST   /api/payments/webhook             # Stripe webhook handler
GET    /api/payments/billing-portal      # Customer billing portal
```

## 🧩 Components

### Core Components

#### Form Components (`src/components/forms/`)
- **Button.tsx** - Customizable button with loading states
- **Input.tsx** - Form input with validation
- **Form.tsx** - Form wrapper with validation
- **FileUpload.tsx** - Drag-and-drop file upload
- **Checkbox.tsx** - Styled checkbox component
- **Radio.tsx** - Radio button group

#### UI Components (`src/components/ui/`)
- **Modal.tsx** - Accessible modal dialogs
- **Toast.tsx** - Notification system
- **Dropdown.tsx** - Dropdown menus
- **Tooltip.tsx** - Contextual tooltips
- **LoadingSpinner.tsx** - Loading indicators
- **LazyImage.tsx** - Optimized image loading

#### Table Components (`src/components/table/`)
- **Table.tsx** - Responsive data table
- **TransactionTable.tsx** - Financial transaction table
- **Pagination.tsx** - Table pagination
- **CategoryTag.tsx** - Transaction category tags

### Custom Hooks

#### API Hooks (`src/hooks/`)
- **useApi.ts** - HTTP request management
- **useAuth.ts** - Authentication state
- **useToast.ts** - Toast notifications
- **usePerformance.ts** - Performance monitoring

### Context Providers

#### Global State (`src/contexts/`)
- **AuthContext.tsx** - User authentication
- **ThemeContext.tsx** - Dark/light theme
- **ModalContext.tsx** - Modal state management

## 📊 Scripts

### Development Scripts
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
npm run type-check       # TypeScript type checking
npm run lint             # Code linting
npm run clean            # Clean build artifacts
```

### Backend Scripts
```bash
cd backend
npm run dev              # Start development server
npm run build            # Build TypeScript
npm run start            # Start production server
npm run migrate          # Run database migrations
npm run seed             # Seed database with sample data
npm run test             # Run backend tests
```

### Deployment Scripts
```bash
npm run deploy:frontend  # Deploy to Vercel
npm run deploy:backend   # Deploy to Railway
npm run deploy:docker    # Deploy with Docker
```

## 🔒 Security Features

### Authentication & Authorization
- **JWT Tokens** - Secure, stateless authentication
- **Password Hashing** - bcrypt with salt rounds
- **Session Management** - Automatic token refresh
- **Role-Based Access** - Granular permission system

### Data Protection
- **Input Validation** - Server-side validation for all inputs
- **SQL Injection Prevention** - Parameterized queries
- **XSS Protection** - Content Security Policy headers
- **CSRF Protection** - Cross-site request forgery prevention

### Privacy & Compliance
- **Data Encryption** - Encryption at rest and in transit
- **GDPR Compliance** - Data deletion and export capabilities
- **Audit Logging** - Comprehensive action logging
- **PCI Compliance** - Secure payment processing with Stripe

## 🔧 Performance Optimizations

### Frontend Optimizations
- **Code Splitting** - Dynamic imports for route-based splitting
- **Lazy Loading** - Progressive loading of components and images
- **Bundle Optimization** - Tree shaking and dead code elimination
- **Caching Strategies** - Service worker caching for offline support

### Backend Optimizations
- **Database Indexing** - Optimized database queries
- **Connection Pooling** - Efficient database connections
- **Caching Layer** - Redis caching for frequently accessed data
- **Compression** - Gzip compression for API responses

## 🐛 Troubleshooting

### Common Issues

#### Build Errors
```bash
# Clear dependencies and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear TypeScript cache
npx tsc --build --clean
```

#### Database Connection Issues
```bash
# Check PostgreSQL status
sudo service postgresql status

# Reset database
npm run db:reset
```

#### Port Already in Use
```bash
# Kill processes using ports 3000 or 5000
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

### Debug Mode
Enable debug mode for detailed logging:
```bash
# Frontend
VITE_DEBUG=true npm run dev

# Backend
DEBUG=* npm run dev
```

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help make Runway AI better:

### 🚀 Getting Started

1. **Fork the repository** and clone it locally
2. **Create a feature branch** from `main`
3. **Set up your development environment** following the setup guide above
4. **Make your changes** following our coding standards

### 📝 Contribution Guidelines

#### Code Style
- **TypeScript**: Use TypeScript for all new code
- **ESLint**: Follow the configured ESLint rules
- **Prettier**: Format code with Prettier
- **Naming**: Use descriptive variable and function names
- **Comments**: Add JSDoc comments for public APIs

#### Commit Messages
Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:
```
feat: add new transaction categorization algorithm
fix: resolve dashboard loading issue
docs: update API documentation
style: format code with prettier
refactor: simplify authentication logic
test: add unit tests for transaction service
```

#### Pull Request Process
1. **Update documentation** if you're changing functionality
2. **Add tests** for new features or bug fixes
3. **Ensure all tests pass** (`npm run test`)
4. **Run linting** (`npm run lint`)
5. **Update the README** if needed
6. **Submit a detailed PR description** explaining your changes

### 🐛 Bug Reports

When filing a bug report, please include:
- **Environment details** (OS, Node.js version, browser)
- **Steps to reproduce** the issue
- **Expected vs actual behavior**
- **Screenshots** if applicable
- **Console errors** or logs

### ✨ Feature Requests

For feature requests, please include:
- **Problem description** - what problem does this solve?
- **Proposed solution** - how should it work?
- **Alternative solutions** - what other approaches did you consider?
- **Use cases** - when would this feature be used?

### 🏆 Contributors

Thanks to all the contributors who have helped make Runway AI better:

<!-- Add contributor acknowledgments here -->

## 📚 Resources & Learning

### Documentation
- [React 19 Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

### AI & Financial APIs
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Stripe API Documentation](https://stripe.com/docs/api)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

### Deployment Platforms
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app/)

## 🆘 Support

### Getting Help
- **📖 Documentation**: Check this README and [DEPLOYMENT.md](DEPLOYMENT.md)
- **🐛 Issues**: Search existing [GitHub Issues](https://github.com/your-username/runway-ai/issues)
- **💬 Discussions**: Join our [GitHub Discussions](https://github.com/your-username/runway-ai/discussions)
- **📧 Email**: Contact us at support@runway-ai.com

### Professional Support
For enterprise customers and professional support:
- **Priority Support**: Available with Pro plan ($149/month)
- **Custom Integrations**: Available for enterprise customers
- **Training & Onboarding**: Available upon request

## 🔮 Roadmap

### 🚧 Current Sprint
- [ ] Advanced AI insights dashboard
- [ ] Multi-currency transaction support
- [ ] Mobile app development
- [ ] API rate limiting improvements

### 📅 Upcoming Features
- [ ] **Q1 2024**: Advanced forecasting models
- [ ] **Q2 2024**: Third-party bank integrations
- [ ] **Q3 2024**: Team collaboration features
- [ ] **Q4 2024**: Advanced reporting and analytics

### 💡 Future Considerations
- Real-time collaboration
- Advanced AI financial advisor
- Integration with accounting software
- White-label solutions

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/your-username/runway-ai?style=social)
![GitHub forks](https://img.shields.io/github/forks/your-username/runway-ai?style=social)
![GitHub issues](https://img.shields.io/github/issues/your-username/runway-ai)
![GitHub license](https://img.shields.io/github/license/your-username/runway-ai)

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### What this means:
- ✅ **Commercial use** - You can use this software for commercial purposes
- ✅ **Modification** - You can modify the source code
- ✅ **Distribution** - You can distribute the software
- ✅ **Private use** - You can use the software privately
- ❌ **Liability** - Authors are not liable for any damages
- ❌ **Warranty** - No warranty is provided

---

<div align="center">

**Made with ❤️ by the Runway AI Team**

[Website](https://runway-ai.com) • [Documentation](https://docs.runway-ai.com) • [Support](mailto:support@runway-ai.com)

</div>
