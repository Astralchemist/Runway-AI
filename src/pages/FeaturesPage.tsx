import type React from "react"
import { Link } from "react-router-dom"

const FeaturesPage: React.FC = () => {
  const features = [
    {
      title: "Predict Cash Flow Problems 30 Days Early",
      description: "Increase forecast accuracy by 85% without hiring data scientists. Automatically alerts when cash flow drops below safe levels.",
      icon: "85%"
    },
    {
      title: "Connect All Your Financial Apps in 5 Minutes",
      description: "Eliminate manual data entry forever. One-click sync with QuickBooks, SAP, Salesforce, and 200+ platforms.",
      icon: "5min"
    },
    {
      title: "Cut Monthly Reporting Time by 90%", 
      description: "Turn 3 weeks of manual work into 30-second automated reports. Export board-ready presentations instantly.",
      icon: "90%"
    },
    {
      title: "Find $2M+ in Hidden Costs Per Year",
      description: "Automatically flags duplicate payments, contract overruns, and unusual expenses. ROI within first month guaranteed.",
      icon: "$2M+"
    },
    {
      title: "Monitor 50+ KPIs Without Spreadsheets",
      description: "Real-time dashboards track cash flow, burn rate, margins automatically. Get alerts when metrics drop 5%+.",
      icon: "50+"
    },
    {
      title: "Prevent Cash Shortfalls 3 Months Ahead",
      description: "94% accurate cash flow predictions. Scenario planning shows exactly when you'll need funding or can expand.",
      icon: "94%"
    }
  ]

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-8">
            Find $2M+ in hidden costs in 30 days without hiring consultants
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Process 50,000 transactions in under 10 seconds. Find $2M+ in hidden costs. 
            Generate board-ready reports 15x faster than manual methods.
          </p>
          <Link
            to="/auth"
            className="inline-block px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            See Live Demo
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-24">
            {features.map((feature, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}>
                {/* Feature Image */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="bg-slate-800 rounded-xl aspect-video flex items-center justify-center">
                    <div className="text-center text-slate-400">
                      <div className="w-16 h-16 bg-slate-700 rounded-lg mx-auto mb-4 flex items-center justify-center">
                        <span className="text-xl font-bold text-white">{feature.icon}</span>
                      </div>
                      <p className="text-sm">Feature Demo</p>
                    </div>
                  </div>
                </div>
                
                {/* Feature Content */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <h3 className="text-xl font-semibold mb-4 leading-tight">{feature.title}</h3>
                  <p className="text-base text-slate-400 leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  <Link
                    to="/auth"
                    className="text-blue-700 font-semibold hover:text-blue-800 transition-colors"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Problems */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-16 leading-tight">
            Sound Familiar?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-red-400">Spending too much time on reports?</h3>
              <p className="text-gray-400">
                Stop wasting 3 weeks every month on manual reporting.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4 text-red-400">Can't predict cash flow accurately?</h3>
              <p className="text-gray-400">
                Know exactly when you'll run short 3 months ahead.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4 text-red-400">Missing profitable opportunities?</h3>
              <p className="text-gray-400">
                Find hidden costs and revenue opportunities automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Stats */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-16 leading-tight">
            Built for Performance
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">99.7%</div>
              <div className="text-gray-400">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">&lt;100ms</div>
              <div className="text-gray-400">Response Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-gray-400">Monitoring</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-gray-400">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            Works With Your Tools
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Connect with 200+ financial platforms and tools you already use.
          </p>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 text-gray-600">
            <div className="border border-gray-800 rounded-lg p-4 hover:border-gray-600 transition-colors">
              Salesforce
            </div>
            <div className="border border-gray-800 rounded-lg p-4 hover:border-gray-600 transition-colors">
              QuickBooks
            </div>
            <div className="border border-gray-800 rounded-lg p-4 hover:border-gray-600 transition-colors">
              SAP
            </div>
            <div className="border border-gray-800 rounded-lg p-4 hover:border-gray-600 transition-colors">
              Oracle
            </div>
            <div className="border border-gray-800 rounded-lg p-4 hover:border-gray-600 transition-colors">
              Tableau
            </div>
            <div className="border border-gray-800 rounded-lg p-4 hover:border-gray-600 transition-colors">
              PowerBI
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Experience It?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            See why 2,847 CFOs chose us to boost profit margins by 23%.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth"
              className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Start Finding Hidden Profits
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 border border-gray-600 text-white font-semibold rounded-lg hover:border-gray-400 transition-colors"
            >
              See Live Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FeaturesPage