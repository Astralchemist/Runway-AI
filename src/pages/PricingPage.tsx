"use client"

import type React from "react"
import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"

const PricingPage: React.FC = () => {
  const { isAuthenticated } = useAuth()
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual")

  const plans = [
    {
      id: "starter",
      name: "Solo Finance Team",
      price: "$0",
      period: "forever",
      description: "Perfect for 1-5 person finance teams",
      features: [
        "Basic analytics",
        "Email support",
        "1,000 transactions/month"
      ],
      cta: "Start Free",
      popular: false
    },
    {
      id: "professional",
      name: "Under 50 Employees", 
      price: billingCycle === "annual" ? "$49" : "$59",
      period: "per month",
      description: "For companies with 6-50 employees",
      features: [
        "Automated monthly reports",
        "Predict cash flow problems",
        "Priority support",
        "50,000 transactions/month"
      ],
      cta: "Start Trial",
      popular: true
    },
    {
      id: "enterprise",
      name: "50+ Employees",
      price: billingCycle === "annual" ? "$199" : "$249", 
      period: "per month",
      description: "For companies with 50+ employees",
      features: [
        "Predict cash shortfalls 3 months ahead",
        "Custom analytics dashboards",
        "24/7 phone support",
        "Unlimited transactions"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ]

  const handleSelectPlan = (planId: string) => {
    if (!isAuthenticated) {
      window.location.href = "/auth"
      return
    }
    // Handle plan selection logic
  }

  return (
    <div className="bg-black min-h-screen text-white">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      {/* Hero Section */}
      <section id="main-content" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-semibold text-white mb-6 leading-tight">
              Save $500K+ in 30 days without hiring consultants
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Customers save 40+ hours/week on analysis. Identify $500K+ in cost savings within 30 days. Start free today.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-16">
            <div className="bg-gray-900 p-1 rounded-lg flex">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2 rounded-md transition-colors ${
                  billingCycle === "monthly"
                    ? "bg-white text-black"
                    : "text-gray-400 hover:text-white"
                }`}
                aria-pressed={billingCycle === "monthly"}
                aria-label="Switch to monthly billing"
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`px-6 py-2 rounded-md transition-colors relative ${
                  billingCycle === "annual"
                    ? "bg-white text-black"
                    : "text-gray-400 hover:text-white"
                }`}
                aria-pressed={billingCycle === "annual"}
                aria-label="Switch to annual billing with 20% discount"
              >
                Annual
                <span className="absolute -top-2 -right-2 bg-green-500 text-black text-xs px-2 py-1 rounded-full" aria-hidden="true">
                  20% off
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white border rounded-xl p-6 relative shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full card-interactive ${
                  plan.popular
                    ? "border-blue-700 ring-2 ring-blue-700 ring-opacity-20"
                    : "border-slate-200"
                }`}
                role="article"
                aria-labelledby={`plan-${plan.id}-title`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-700 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center flex-grow flex flex-col">
                  <h3 id={`plan-${plan.id}-title`} className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 mb-6">{plan.description}</p>
                  
                  <div className="mb-8">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-400 ml-2">{plan.period}</span>
                    {plan.id === "professional" && (
                      <div className="text-sm text-green-400 mt-2">
                        Saves 20 hours of manual work monthly
                      </div>
                    )}
                    {plan.id === "enterprise" && (
                      <div className="text-sm text-green-400 mt-2">
                        Typical ROI: 300% in first quarter
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`w-full px-4 py-3 rounded-lg font-semibold transition-colors mb-8 ${
                      plan.popular
                        ? "bg-blue-700 text-white hover:bg-blue-800 btn-primary"
                        : "bg-white border border-blue-700 text-blue-700 hover:bg-blue-50 btn-secondary"
                    }`}
                    aria-label={`Select ${plan.name} plan - ${plan.cta}`}
                  >
                    {plan.cta}
                  </button>

                  <div className="text-left space-y-3 flex-grow mt-auto">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <span className="text-green-600 mr-3">✓</span>
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">Can I change plans anytime?</h3>
              <p className="text-gray-400">
                Yes, upgrade or downgrade your plan instantly. Changes take effect immediately.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-2">Is there a free trial?</h3>
              <p className="text-gray-400">
                All paid plans include a 14-day free trial. No credit card required.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-2">What about refunds?</h3>
              <p className="text-gray-400">
                30-day money-back guarantee. No questions asked.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to start?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Trusted by finance teams managing $2.1B+ in assets.
          </p>
          <button
            onClick={() => handleSelectPlan("professional")}
            className="px-4 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 ease-out btn-primary"
            aria-label="Start finding hidden profits with the Professional plan"
          >
            Start Finding Hidden Profits
          </button>
        </div>
      </section>
    </div>
  )
}

export default PricingPage