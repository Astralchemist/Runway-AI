import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const productLinks = [
    { name: 'AI Analytics', href: '/features' },
    { name: 'Risk Management', href: '/features#risk' },
    { name: 'Portfolio Optimization', href: '/features#portfolio' },
    { name: 'Compliance Tools', href: '/features#compliance' },
    { name: 'API Documentation', href: '/api' },
    { name: 'Model Marketplace', href: '/models' }
  ];

  const solutionsLinks = [
    { name: 'Investment Firms', href: '/solutions/investment' },
    { name: 'Corporate Finance', href: '/solutions/corporate' },
    { name: 'Banking & Credit', href: '/solutions/banking' },
    { name: 'Wealth Management', href: '/solutions/wealth' },
    { name: 'Regulatory Compliance', href: '/solutions/compliance' },
    { name: 'Enterprise Solutions', href: '/solutions/enterprise' }
  ];

  const companyLinks = [
    { name: 'About', href: '/about' },
    { name: 'Features', href: '/features' },
    { name: 'Contact', href: '/contact' },
    { name: 'Careers', href: '/careers' }
  ];

  const supportLinks = [
    { name: 'Help Center', href: '/help' },
    { name: 'Contact Sales', href: '/contact' },
    { name: 'Technical Support', href: '/support' },
    { name: 'Implementation Services', href: '/services' },
    { name: 'Security & Compliance', href: '/security' },
    { name: 'Status Page', href: '/status' }
  ];

  const certifications = [
    { name: 'SOC 2 Type II', icon: 'SOC2' },
    { name: 'ISO 27001', icon: 'ISO' },
    { name: 'GDPR Compliant', icon: 'GDPR' },
    { name: 'FINRA Registered', icon: 'FINRA' }
  ];

  const integrationPartners = [
    'Bloomberg Terminal', 'Refinitiv Eikon', 'FactSet', 'Morningstar Direct', 'S&P Capital IQ', 'QuickBooks'
  ];

  return (
    <footer className="bg-black text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href} 
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link to="/features" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Features</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Pricing</Link></li>
              <li><Link to="/api" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">API</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/help" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Help Center</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Contact Sales</Link></li>
              <li><Link to="/status" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Status</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link to="/privacy" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Privacy</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Terms</Link></li>
              <li><Link to="/security" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Security</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-sm">R</span>
              </div>
              <span className="text-white font-bold text-xl">Runway AI</span>
            </div>
            
            <div className="text-gray-500 text-sm">
              © {currentYear} Runway AI. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;