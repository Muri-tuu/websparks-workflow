import React from 'react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for individuals getting started',
      features: [
        'Up to 3 workspaces',
        'Basic AI suggestions',
        'Core integrations',
        'Mobile app access',
        'Community support'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Pro',
      price: '$15',
      period: 'per month',
      description: 'For professionals who need more power',
      features: [
        'Unlimited workspaces',
        'Advanced AI assistant',
        'All integrations',
        'Priority support',
        'Advanced analytics',
        'Custom automations'
      ],
      cta: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Team',
      price: '$50',
      period: 'per month',
      description: 'For teams that work better together',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Admin controls',
        'SSO integration',
        'Advanced security',
        'Dedicated support'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50 dark:bg-dark-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-600 dark:text-white">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-secondary-500 dark:text-gray-300 max-w-2xl mx-auto">
            Choose the plan that fits your workflow. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 rounded-2xl ${
                plan.popular 
                  ? 'bg-white dark:bg-dark-700 shadow-2xl dark:shadow-2xl dark:shadow-black/50 border-2 border-primary-500 transform scale-105' 
                  : 'bg-white dark:bg-dark-700 shadow-lg hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/50'
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center space-y-4 mb-8">
                <h3 className="text-2xl font-bold text-dark-600 dark:text-white">{plan.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl font-bold text-dark-600 dark:text-white">{plan.price}</span>
                    <span className="text-secondary-500 dark:text-gray-400">/{plan.period}</span>
                  </div>
                  <p className="text-secondary-500 dark:text-gray-400">{plan.description}</p>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <i className="bi bi-check-circle-fill text-green-500"></i>
                    <span className="text-secondary-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-4 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-primary-500 text-white hover:bg-primary-600'
                    : 'border-2 border-primary-500 text-primary-500 dark:text-primary-400 dark:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 space-y-4">
          <p className="text-secondary-500 dark:text-gray-400">
            All plans include our 14-day free trial. No credit card required.
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-secondary-500 dark:text-gray-400">
            <div className="flex items-center space-x-2">
              <i className="bi bi-shield-check text-green-500"></i>
              <span>Enterprise security</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="bi bi-headset text-green-500"></i>
              <span>24/7 support</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="bi bi-arrow-repeat text-green-500"></i>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
