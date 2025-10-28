import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      icon: 'bi-kanban',
      title: 'Visual Canvas',
      description: 'Map your ideas, tasks, and projects on an infinite canvas. See connections and priorities at a glance.',
      color: 'primary'
    },
    {
      icon: 'bi-robot',
      title: 'AI Assistant',
      description: 'Your silent partner in productivity. Get smart suggestions, automate routine tasks, and never miss a beat.',
      color: 'accent'
    },
    {
      icon: 'bi-diagram-3',
      title: 'Project Visualizer',
      description: 'Transform complex projects into clear timelines and visual workflows that everyone can understand.',
      color: 'secondary'
    },
    {
      icon: 'bi-puzzle',
      title: 'Smart Integrations',
      description: 'Connect your favorite tools seamlessly. Calendar, docs, communication - all in one unified workspace.',
      color: 'primary'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white dark:bg-dark-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-600 dark:text-white">
            Everything You Need
          </h2>
          <p className="text-lg text-secondary-500 dark:text-gray-300 max-w-2xl mx-auto">
            Powerful features designed to eliminate context switching and keep you in the flow state.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-gray-50 dark:bg-dark-800 hover:bg-white dark:hover:bg-dark-700 hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/50 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`w-16 h-16 bg-${feature.color}-100 dark:bg-${feature.color}-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <i className={`${feature.icon} text-2xl text-${feature.color}-500 dark:text-${feature.color}-400`}></i>
              </div>
              
              <h3 className="text-xl font-semibold text-dark-600 dark:text-white mb-3">
                {feature.title}
              </h3>
              
              <p className="text-secondary-500 dark:text-gray-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl p-8 lg:p-12 text-center text-white">
          <div className="max-w-3xl mx-auto space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold">
              Ready to Transform Your Workflow?
            </h3>
            <p className="text-lg opacity-90">
              Join thousands of professionals who have already unified their productivity with WorkFloe.
            </p>
            <button className="bg-white text-primary-500 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              Start Your Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
