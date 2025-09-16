import React, { useState } from 'react';
import Button from '../../components/forms/Button';
import EmptyState from '../../components/EmptyState';
import { CardSkeleton } from '../../components/LoadingSkeleton';

const ModelsPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasModels, setHasModels] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'risk' | 'forecasting' | 'portfolio' | 'compliance'>('all');

  const models = [
    {
      id: 1,
      name: 'Portfolio Risk Analyzer',
      type: 'Risk Management',
      category: 'risk',
      status: 'deployed',
      accuracy: '97.3%',
      lastTrained: '2 hours ago',
      apiCalls: '12.4k',
      monthlyVolume: '$2.1B',
      description: 'Advanced portfolio risk assessment with real-time market volatility analysis and stress testing capabilities.',
      confidence: 98.7,
      businessImpact: 'High',
      compliance: ['SOX', 'Basel III', 'MiFID II'],
      performance: {
        precision: 97.3,
        recall: 96.8,
        f1Score: 97.0
      }
    },
    {
      id: 2,
      name: 'Market Forecasting Engine',
      type: 'Predictive Analytics',
      category: 'forecasting',
      status: 'training',
      accuracy: '94.8%',
      lastTrained: '6 hours ago',
      apiCalls: '8.7k',
      monthlyVolume: '$1.8B',
      description: 'Multi-horizon market prediction model using ensemble methods and alternative data sources.',
      confidence: 94.2,
      businessImpact: 'Critical',
      compliance: ['FINRA', 'SEC'],
      performance: {
        precision: 94.8,
        recall: 93.5,
        f1Score: 94.1
      }
    },
    {
      id: 3,
      name: 'Credit Default Predictor',
      type: 'Credit Scoring',
      category: 'risk',
      status: 'deployed',
      accuracy: '96.1%',
      lastTrained: '1 day ago',
      apiCalls: '15.2k',
      monthlyVolume: '$950M',
      description: 'Deep learning model for credit default prediction with explainable AI features for regulatory compliance.',
      confidence: 96.8,
      businessImpact: 'High',
      compliance: ['FCRA', 'GDPR', 'CCPA'],
      performance: {
        precision: 96.1,
        recall: 95.4,
        f1Score: 95.7
      }
    },
    {
      id: 4,
      name: 'Algorithmic Trading Strategy',
      type: 'Execution Optimization',
      category: 'portfolio',
      status: 'deployed',
      accuracy: '91.7%',
      lastTrained: '4 hours ago',
      apiCalls: '45.8k',
      monthlyVolume: '$5.3B',
      description: 'High-frequency trading algorithm with adaptive execution strategies and market microstructure analysis.',
      confidence: 92.1,
      businessImpact: 'Critical',
      compliance: ['MiFID II', 'Reg NMS'],
      performance: {
        precision: 91.7,
        recall: 90.8,
        f1Score: 91.2
      }
    },
    {
      id: 5,
      name: 'ESG Compliance Monitor',
      type: 'Regulatory Compliance',
      category: 'compliance',
      status: 'beta',
      accuracy: '93.4%',
      lastTrained: '12 hours ago',
      apiCalls: '3.1k',
      monthlyVolume: '$780M',
      description: 'Environmental, Social, and Governance compliance tracking with automated reporting and risk assessment.',
      confidence: 89.6,
      businessImpact: 'Medium',
      compliance: ['SFDR', 'TCFD', 'SASB'],
      performance: {
        precision: 93.4,
        recall: 91.2,
        f1Score: 92.3
      }
    },
    {
      id: 6,
      name: 'Fraud Detection System',
      type: 'Security Analytics',
      category: 'risk',
      status: 'deployed',
      accuracy: '98.9%',
      lastTrained: '30 minutes ago',
      apiCalls: '67.3k',
      monthlyVolume: '$12.7B',
      description: 'Real-time fraud detection using behavioral analytics and anomaly detection for financial transactions.',
      confidence: 99.1,
      businessImpact: 'Critical',
      compliance: ['PCI DSS', 'AML', 'KYC'],
      performance: {
        precision: 98.9,
        recall: 98.2,
        f1Score: 98.5
      }
    }
  ];

  const categories = [
    { id: 'all', name: 'All Models', count: models.length },
    { id: 'risk', name: 'Risk Management', count: models.filter(m => m.category === 'risk').length },
    { id: 'forecasting', name: 'Forecasting', count: models.filter(m => m.category === 'forecasting').length },
    { id: 'portfolio', name: 'Portfolio', count: models.filter(m => m.category === 'portfolio').length },
    { id: 'compliance', name: 'Compliance', count: models.filter(m => m.category === 'compliance').length }
  ];

  const filteredModels = selectedCategory === 'all' 
    ? models 
    : models.filter(model => model.category === selectedCategory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'deployed': return 'text-success-400 bg-success-100';
      case 'training': return 'text-warning-600 bg-warning-100';
      case 'beta': return 'text-primary-600 bg-primary-100';
      case 'inactive': return 'text-gray-500 bg-gray-100';
      default: return 'text-gray-500 bg-gray-100';
    }
  };

  const getBusinessImpactColor = (impact: string) => {
    switch (impact) {
      case 'Critical': return 'text-error-600 bg-error-100';
      case 'High': return 'text-warning-600 bg-warning-100';
      case 'Medium': return 'text-primary-600 bg-primary-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'deployed':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'training':
        return (
          <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        );
      case 'beta':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <div className="h-8 bg-gray-200 rounded w-32 mb-2 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-64 animate-pulse"></div>
            </div>
            <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!hasModels) {
    return (
      <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">AI Models</h1>
              <p className="text-gray-600 mt-2">Build and deploy financial intelligence models</p>
            </div>
          </div>
          
          <EmptyState
            illustration="data"
            title="No AI Models Deployed"
            description="Start building your financial intelligence with our pre-configured models or create custom solutions tailored to your needs."
            action={{
              label: 'Deploy First Model',
              onClick: () => setHasModels(true)
            }}
            secondaryAction={{
              label: 'Browse Templates',
              onClick: () => {},
              variant: 'outline'
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">AI Models</h1>
            <p className="text-gray-600 mt-2">Deploy and manage your financial intelligence models</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export Models
            </Button>
            <Button variant="primary" className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Deploy New Model
            </Button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id as any)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white shadow-lg transform -translate-y-0.5'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {category.name}
              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                selectedCategory === category.id
                  ? 'bg-primary-400 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Models Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {filteredModels.map((model) => (
            <div key={model.id} className="group bg-white rounded-3xl p-8 shadow-lg border border-gray-200 hover:shadow-2xl transition-all duration-500 hover:transform hover:-translate-y-2">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors">
                    {model.name}
                  </h3>
                  <span className="text-primary-600 text-sm font-semibold">{model.type}</span>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(model.status)}`}>
                    {getStatusIcon(model.status)}
                    <span className="ml-1 capitalize">{model.status}</span>
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBusinessImpactColor(model.businessImpact)}`}>
                    {model.businessImpact} Impact
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-700 text-sm mb-6 leading-relaxed">
                {model.description}
              </p>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-gray-500 text-xs font-medium mb-1">Model Accuracy</p>
                  <p className="text-2xl font-bold text-gray-900">{model.accuracy}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-gradient-to-r from-success-500 to-success-600 h-2 rounded-full" 
                      style={{ width: `${parseFloat(model.accuracy)}%` }}
                    ></div>
                  </div>
                </div>
                <div className="bg-primary-50 rounded-xl p-4">
                  <p className="text-primary-600 text-xs font-medium mb-1">Monthly Volume</p>
                  <p className="text-2xl font-bold text-primary-900">{model.monthlyVolume}</p>
                  <p className="text-primary-600 text-xs mt-1">{model.apiCalls} API calls</p>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Performance Metrics</h4>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-xs text-gray-600">Precision</p>
                    <p className="text-sm font-bold text-gray-900">{model.performance.precision}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Recall</p>
                    <p className="text-sm font-bold text-gray-900">{model.performance.recall}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">F1-Score</p>
                    <p className="text-sm font-bold text-gray-900">{model.performance.f1Score}%</p>
                  </div>
                </div>
              </div>

              {/* Compliance Badges */}
              <div className="mb-6">
                <p className="text-xs font-medium text-gray-600 mb-2">Compliance</p>
                <div className="flex flex-wrap gap-2">
                  {model.compliance.map((comp, index) => (
                    <span key={index} className="px-2 py-1 bg-success-100 text-success-800 text-xs font-medium rounded-md">
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              {/* Last Trained */}
              <div className="flex items-center text-gray-500 text-xs mb-6">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Last trained {model.lastTrained}
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="primary" size="sm" className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700">
                  View Analytics
                </Button>
                <Button variant="outline" size="sm" className="px-4 border-gray-300 text-gray-700 hover:bg-gray-50">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Model Templates Section */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Financial Model Templates</h2>
          <p className="text-gray-600 mb-8">Pre-configured models optimized for financial services</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                name: 'Risk Assessment', 
                icon: 'RISK', 
                description: 'Portfolio and credit risk analysis',
                popular: true
              },
              { 
                name: 'Market Prediction', 
                icon: 'PRED', 
                description: 'Time series forecasting models'
              },
              { 
                name: 'Fraud Detection', 
                icon: 'FRAUD', 
                description: 'Real-time transaction monitoring'
              },
              { 
                name: 'Compliance Monitor', 
                icon: 'COMP', 
                description: 'Regulatory compliance tracking'
              }
            ].map((template, index) => (
              <div key={index} className="relative group bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer hover:transform hover:-translate-y-1">
                {template.popular && (
                  <div className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                    Popular
                  </div>
                )}
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xs">{template.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{template.name}</h3>
                <p className="text-gray-600 text-sm">{template.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelsPage;