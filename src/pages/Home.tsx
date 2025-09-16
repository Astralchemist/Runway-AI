import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      {/* Hero Section */}
      <section id="main-content" className="min-h-screen flex items-center px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="max-w-xl">
              <h1 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight">
                Spot profit opportunities in 60 seconds
                <br />
                <span className="text-slate-400">without hiring analysts</span>
              </h1>
              
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Analyze $10M+ transactions instantly. Spot profit opportunities 3x faster than spreadsheets. 
                Cut financial reporting time from weeks to minutes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Link
                  to="/auth"
                  className="px-4 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 ease-out btn-primary"
                  aria-label="Start your free trial to find hidden profits"
                >
                  Start Finding Hidden Profits
                </Link>
                <Link
                  to="/pricing"
                  className="px-4 py-3 bg-white border border-blue-700 text-blue-700 font-semibold rounded-lg hover:bg-blue-50 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 ease-out btn-secondary"
                  aria-label="View pricing plans and get your cost savings report"
                >
                  Get My Cost Savings Report
                </Link>
              </div>

              <div className="text-sm text-slate-500">
                No credit card required • Cancel anytime
              </div>
            </div>

            {/* Hero Image/Video */}
            <div className="lg:order-2 order-1">
              <div className="bg-slate-800 rounded-xl aspect-video lg:aspect-square flex items-center justify-center">
                <div className="text-center text-slate-400">
                  <div className="w-16 h-16 bg-slate-700 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl">▶</span>
                  </div>
                  <p className="text-sm">Product Demo Video</p>
                  <p className="text-xs text-slate-500 mt-1">See $2M+ in savings found in 60 seconds</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-white mb-6 leading-tight">
              Everything you need to succeed
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Powerful tools designed to transform your financial operations and boost profitability.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-200 ease-out bg-slate-900 rounded-lg p-6 card-interactive" role="article" aria-labelledby="feature-1-title">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-6">
                <span className="text-xs text-black font-bold">$1K+</span>
              </div>
              <h3 id="feature-1-title" className="text-xl font-semibold text-white mb-4 leading-tight">Spot Hidden Costs in Real-Time</h3>
              <p className="text-base text-slate-400 leading-relaxed">
                Automatically flags unusual expenses over $1,000. Catches budget overruns before they impact cash flow.
              </p>
            </div>

            <div className="text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-200 ease-out bg-slate-900 rounded-lg p-6 card-interactive" role="article" aria-labelledby="feature-2-title">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-6">
                <span className="text-xs text-black font-bold">30s</span>
              </div>
              <h3 id="feature-2-title" className="text-xl font-semibold text-white mb-4 leading-tight">Generate Reports in 30 Seconds</h3>
              <p className="text-base text-slate-400 leading-relaxed">
                Turn 3 weeks of manual work into 30-second automated reports. Export to PowerPoint with one click.
              </p>
            </div>

            <div className="text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-200 ease-out bg-slate-900 rounded-lg p-6 card-interactive" role="article" aria-labelledby="feature-3-title">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-6">
                <span className="text-xs text-black font-bold">SOC2</span>
              </div>
              <h3 id="feature-3-title" className="text-xl font-semibold text-white mb-4 leading-tight">SOC 2 Compliant Security</h3>
              <p className="text-base text-slate-400 leading-relaxed">
                Meets banking regulations. 256-bit encryption. Multi-factor authentication on all accounts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 px-6 border-t border-slate-700">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-white mb-6 leading-tight">
              Trusted by Finance Leaders
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Join thousands of CFOs who've transformed their financial operations.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-3">2,847</div>
              <div className="text-base text-slate-400">CFOs increased profit margins by 23%</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-3">$2.1B+</div>
              <div className="text-base text-slate-400">Assets under management</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-3">47 min</div>
              <div className="text-base text-slate-400">Average time to first insight</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-white mb-6 leading-tight">
              Ready to get started?
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Join 2,847 CFOs who've increased profit margins by 23% in 90 days.
            </p>
          </div>
          
          <div className="text-center">
          <Link
            to="/auth"
            className="inline-block px-4 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 ease-out btn-primary"
            aria-label="Start your free trial now"
          >
            Start Your Free Trial
          </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home