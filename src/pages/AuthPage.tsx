import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface AuthPageProps {
  onSuccess?: () => void;
}

const AuthPage = ({ onSuccess }: AuthPageProps) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    agreeToTerms: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
    
    if (error) setError(null);
  };

  const isLogin = mode === 'login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Validation for registration
    if (!isLogin) {
      if (!formData.agreeToTerms) {
        setError('Please accept the Terms of Service and Privacy Policy');
        setIsLoading(false);
        return;
      }
    }

    try {
      // Simulate auth process
      setTimeout(() => {
        if (onSuccess) {
          onSuccess();
        } else {
          navigate('/dashboard');
        }
        setIsLoading(false);
      }, 1500);
    } catch (err) {
      setError('Authentication failed. Please try again.');
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: 'AI',
      title: 'AI-Powered Analytics',
      description: 'Advanced machine learning for financial insights'
    },
    {
      icon: 'SEC',
      title: 'Enterprise Security',
      description: 'Bank-grade security with SOC 2 compliance'
    },
    {
      icon: 'API',
      title: 'Seamless Integration',
      description: 'Connect with 200+ financial platforms'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-primary-900"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%20100%20100%22%20xmlns%3D%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpolygon%20points%3D%2250%200%2060%2040%20100%2050%2060%2060%2050%20100%2040%2060%200%2050%2040%2040%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        
        <div className="relative z-10 flex flex-col justify-center px-12 py-16">
          <div className="mb-12">
            <Link to="/" className="text-4xl font-black text-white mb-4 block">
              Runway AI
            </Link>
            <h1 className="text-4xl font-bold text-white mb-6 leading-tight">
              Transform Your Financial Future with AI
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Join 2,847 CFOs at 127 companies who use Runway AI for 
              99.7% accurate financial forecasting.
            </p>
          </div>
          
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-600/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-primary-500/30">
                  <span className="text-primary-400 font-bold text-sm">{feature.icon}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                  <p className="text-gray-300 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">SC</span>
              </div>
              <div>
                <p className="text-white font-semibold">Sarah Chen, CFO</p>
                <p className="text-gray-300 text-sm">TechCorp Industries</p>
              </div>
            </div>
            <blockquote className="text-white italic">
              "Runway AI transformed our financial planning. We achieved 40% better forecasting accuracy in just 30 days."
            </blockquote>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          {/* Mobile Logo */}
          <div className="text-center mb-8 lg:hidden">
            <Link to="/" className="text-3xl font-black text-gray-900">
              Runway AI
            </Link>
          </div>

          {/* Form Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Start Your Free Trial'}
            </h2>
            <p className="text-gray-600">
              {isLogin 
                ? 'Sign in to access your financial intelligence dashboard' 
                : 'Join 2,847 CFOs who increased profit margins by 23% in 90 days'
              }
            </p>
          </div>

          {/* Social Proof for Registration */}
          {!isLogin && (
            <div className="mb-8 p-4 bg-success-50 border border-success-200 rounded-xl">
              <div className="flex items-center justify-center space-x-6 text-sm">
                <div className="text-center">
                  <div className="font-bold text-success-800">2,847</div>
                  <div className="text-success-600">CFOs</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-success-800">$2.1B+</div>
                  <div className="text-success-600">Analyzed Daily</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-success-800">127</div>
                  <div className="text-success-600">Companies</div>
                </div>
              </div>
            </div>
          )}

          {/* Main Form */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-error-50 border border-error-200 text-error-800 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}


              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 pr-12"
                    placeholder={isLogin ? "Enter password" : "Create secure password"}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {showPassword ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      )}
                    </svg>
                  </button>
                </div>
                {!isLogin && (
                  <p className="text-xs text-gray-600 mt-1">
                    We'll ask for company details after you see the product.
                  </p>
                )}
              </div>


              {isLogin && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">Remember me</span>
                  </label>
                  <button
                    type="button"
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {!isLogin && (
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                    required={!isLogin}
                  />
                  <label className="ml-3 text-sm text-gray-700">
                    I agree to the{' '}
                    <Link to="/terms" className="text-primary-600 hover:text-primary-700 font-medium">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-primary-600 hover:text-primary-700 font-medium">
                      Privacy Policy
                    </Link>
                  </label>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-primary-600 hover:to-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {isLogin ? 'Signing In...' : 'Creating Account...'}
                  </span>
                ) : (
                  isLogin ? 'Sign In to Dashboard' : 'Start Free Trial'
                )}
              </button>
            </form>

            {/* Trial Benefits for Registration */}
            {!isLogin && (
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <p className="text-sm font-medium text-gray-900 mb-2">Your free trial includes:</p>
                <div className="text-xs text-gray-700 space-y-1">
                  <div className="flex items-center">
                    <div className="w-1 h-1 bg-primary-500 rounded-full mr-2"></div>
                    14-day access to all premium features
                  </div>
                  <div className="flex items-center">
                    <div className="w-1 h-1 bg-primary-500 rounded-full mr-2"></div>
                    Unlimited AI-powered financial analysis
                  </div>
                  <div className="flex items-center">
                    <div className="w-1 h-1 bg-primary-500 rounded-full mr-2"></div>
                    Priority support from our financial experts
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <button
                  onClick={() => setMode(isLogin ? 'register' : 'login')}
                  className="text-primary-600 hover:text-primary-700 font-semibold"
                >
                  {isLogin ? 'Start Free Trial' : 'Sign In'}
                </button>
              </p>
            </div>
          </div>

          {/* Trust Statement */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Your data is encrypted and never shared. Cancel anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;