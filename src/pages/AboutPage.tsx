import type React from "react"
import { Link } from "react-router-dom"

const AboutPage: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-8">
            Increase profit margins 23% in 90 days without hiring experts
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            15+ years at Goldman Sachs + Google AI expertise. 
            Helped 2,847 CFOs increase profit margins by 23% in 90 days.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Our Mission</h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            We help finance teams make better decisions faster.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500K+</div>
              <div className="text-gray-400">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">$2.1B</div>
              <div className="text-gray-400">Data Processed Daily</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-gray-400">Enterprise Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-gray-400">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Leadership Team</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-black font-bold">AS</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Alexandra Sterling</h3>
              <p className="text-gray-400 mb-4">CEO</p>
              <p className="text-sm text-gray-500">
                Led $500M cost reduction initiative at Goldman Sachs.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-black font-bold">MC</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Dr. Marcus Chen</h3>
              <p className="text-gray-400 mb-4">CTO</p>
              <p className="text-sm text-gray-500">
                Built Google's $2B revenue prediction system.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl text-black font-bold">IR</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Isabella Rodriguez</h3>
              <p className="text-gray-400 mb-4">CPO</p>
              <p className="text-sm text-gray-500">
                Scaled unknown Vietnamese startup to $100M ARR.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Our Values</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-xs text-black font-bold">5min</span>
              </div>
              <h3 className="text-xl font-bold mb-4">5-Minute Setup</h3>
              <p className="text-base text-gray-400 leading-relaxed">
                Connect your data sources in under 5 minutes. No IT team required, no complex configurations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-xs text-black font-bold">2hr</span>
              </div>
              <h3 className="text-xl font-bold mb-4">2-Hour Support Response</h3>
              <p className="text-base text-gray-400 leading-relaxed">
                Average support response time under 2 hours. Live chat with finance experts, not bots.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-xs text-black font-bold">99.9%</span>
              </div>
              <h3 className="text-xl font-bold mb-4">99.9% Uptime Guarantee</h3>
              <p className="text-base text-gray-400 leading-relaxed">
                SLA-backed uptime with automatic failover. Your reports are always available when you need them.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-xs text-black font-bold">23%</span>
              </div>
              <h3 className="text-xl font-bold mb-4">23% Average Profit Increase</h3>
              <p className="text-base text-gray-400 leading-relaxed">
                Our customers see an average 23% increase in profit margins within 90 days of implementation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to join us?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Start your journey with Runway AI today.
          </p>
          <Link
            to="/auth"
            className="inline-block px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Start Finding Hidden Profits
          </Link>
        </div>
      </section>
    </div>
  )
}

export default AboutPage