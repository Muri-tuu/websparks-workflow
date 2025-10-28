import React, { useState } from 'react';

const ValidationSurvey: React.FC = () => {
  const [responses, setResponses] = useState({
    toolCount: '',
    contextSwitching: '',
    biggestPain: '',
    topIntegration: '',
    payForAI: '',
    workflowChallenge: '',
    currentSolution: '',
    teamSize: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Survey responses:', responses);
    // Here you would typically send to your analytics service
    alert('Thank you for your feedback! We will use this to improve WorkFloe.');
  };

  const handleChange = (field: string, value: string) => {
    setResponses(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-20 bg-primary-50 dark:bg-dark-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-600 dark:text-white">
            Help Us Build Better
          </h2>
          <p className="text-lg text-secondary-500 dark:text-gray-300">
            Your insights will shape the future of WorkFloe. This survey takes just 2 minutes.
          </p>
        </div>

        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-xl dark:shadow-2xl dark:shadow-black/50 p-8 transition-colors duration-300">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-sm font-semibold text-dark-600 dark:text-white mb-3">
                How many different tools do you use daily for work?
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['1-3', '4-6', '7-10', '10+'].map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleChange('toolCount', option)}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      responses.toolCount === option
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                        : 'border-gray-200 dark:border-dark-600 hover:border-primary-300 dark:hover:border-primary-400 text-dark-600 dark:text-gray-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark-600 dark:text-white mb-3">
                How often do you lose context when switching between tools?
              </label>
              <div className="space-y-2">
                {['Never', 'Rarely', 'Sometimes', 'Often', 'Always'].map(option => (
                  <label key={option} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="contextSwitching"
                      value={option}
                      onChange={(e) => handleChange('contextSwitching', e.target.value)}
                      className="text-primary-500 focus:ring-primary-500"
                    />
                    <span className="text-secondary-600 dark:text-gray-300">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark-600 dark:text-white mb-3">
                What is your biggest pain point with current productivity tools?
              </label>
              <textarea
                value={responses.biggestPain}
                onChange={(e) => handleChange('biggestPain', e.target.value)}
                className="w-full p-4 border-2 border-gray-200 dark:border-dark-600 rounded-lg focus:border-primary-500 focus:outline-none bg-white dark:bg-dark-700 text-dark-600 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                rows={3}
                placeholder="Tell us about your workflow frustrations..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark-600 dark:text-white mb-3">
                What is the top integration you would want in a unified workspace?
              </label>
              <select
                value={responses.topIntegration}
                onChange={(e) => handleChange('topIntegration', e.target.value)}
                className="w-full p-4 border-2 border-gray-200 dark:border-dark-600 rounded-lg focus:border-primary-500 focus:outline-none bg-white dark:bg-dark-700 text-dark-600 dark:text-white"
              >
                <option value="">Select an integration</option>
                <option value="google-workspace">Google Workspace</option>
                <option value="slack">Slack</option>
                <option value="notion">Notion</option>
                <option value="figma">Figma</option>
                <option value="github">GitHub</option>
                <option value="trello">Trello</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark-600 dark:text-white mb-3">
                Would you pay for AI-powered productivity suggestions?
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {['Yes, definitely', 'Maybe', 'No'].map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleChange('payForAI', option)}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      responses.payForAI === option
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                        : 'border-gray-200 dark:border-dark-600 hover:border-primary-300 dark:hover:border-primary-400 text-dark-600 dark:text-gray-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-500 text-white py-4 rounded-lg hover:bg-primary-600 transition-colors font-semibold"
            >
              Submit Survey
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ValidationSurvey;
