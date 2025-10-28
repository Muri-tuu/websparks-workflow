import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-dark-900/90 backdrop-blur-md border-b border-gray-100 dark:border-dark-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <i className="bi bi-lightning-charge-fill text-white text-lg"></i>
            </div>
            <span className="text-xl font-bold text-dark-600 dark:text-white">WorkFloe</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-secondary-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">Features</a>
            <a href="#pricing" className="text-secondary-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">Pricing</a>
            <a href="#about" className="text-secondary-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">About</a>
            <ThemeToggle />
            <button className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors">
              Join Beta
            </button>
          </nav>

          <div className="md:hidden flex items-center space-x-3">
            <ThemeToggle />
            <button 
              className="p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className={`bi ${isMenuOpen ? 'bi-x' : 'bi-list'} text-2xl text-dark-600 dark:text-white`}></i>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-dark-900 border-b border-gray-100 dark:border-dark-700 py-4 transition-colors duration-300">
            <nav className="flex flex-col space-y-4 px-4">
              <a href="#features" className="text-secondary-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">Features</a>
              <a href="#pricing" className="text-secondary-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">Pricing</a>
              <a href="#about" className="text-secondary-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">About</a>
              <button className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors w-full">
                Join Beta
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
