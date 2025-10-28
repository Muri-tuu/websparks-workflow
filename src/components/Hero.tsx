import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="pt-20 sm:pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-700 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 px-4 py-2 rounded-full text-sm font-medium">
                <i className="bi bi-stars"></i>
                <span>AI-Powered Productivity</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-600 dark:text-white leading-tight">
                Unify Your
                <span className="text-primary-500 dark:text-primary-400 block">Workflow</span>
              </h1>
              <p className="text-lg sm:text-xl text-secondary-500 dark:text-gray-300 leading-relaxed">
                From chaos to clarity. Transform scattered tools into one intelligent workspace where ideas take flight and productivity soars.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary-500 text-white px-8 py-4 rounded-lg hover:bg-primary-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                <span className="flex items-center justify-center space-x-2">
                  <span className="font-semibold">Start Free Trial</span>
                  <i className="bi bi-arrow-right"></i>
                </span>
              </button>
              <button className="border-2 border-primary-500 text-primary-500 dark:text-primary-400 dark:border-primary-400 px-8 py-4 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                Watch Demo
              </button>
            </div>

            <div className="flex items-center space-x-6 text-sm text-secondary-500 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <i className="bi bi-check-circle-fill text-green-500"></i>
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="bi bi-check-circle-fill text-green-500"></i>
                <span>No credit card required</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-2xl dark:shadow-2xl dark:shadow-black/50 p-8 transform rotate-3 hover:rotate-0 transition-all duration-500">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-dark-600 dark:text-white">Project Dashboard</h3>
                  <i className="bi bi-three-dots text-secondary-500 dark:text-gray-400"></i>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-primary-50 dark:bg-primary-900/30 rounded-lg">
                    <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                    <span className="text-sm text-dark-600 dark:text-gray-200">Design System Update</span>
                    <div className="ml-auto bg-accent-500 text-white text-xs px-2 py-1 rounded">AI</div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-dark-700 rounded-lg">
                    <div className="w-3 h-3 bg-secondary-500 rounded-full"></div>
                    <span className="text-sm text-dark-600 dark:text-gray-200">Client Presentation</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/30 rounded-lg">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-dark-600 dark:text-gray-200">Code Review Complete</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-dark-600 pt-4">
                  <div className="flex items-center space-x-2 text-sm text-secondary-500 dark:text-gray-400">
                    <i className="bi bi-robot"></i>
                    <span>AI suggests: Link calendar for deadline tracking</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent-500 rounded-full flex items-center justify-center shadow-lg">
              <i className="bi bi-lightning-charge-fill text-white text-2xl"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
