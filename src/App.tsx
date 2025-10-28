import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import ValidationSurvey from './components/ValidationSurvey';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-dark-900 font-primary transition-colors duration-300">
        <Header />
        <Hero />
        <Features />
        <Pricing />
        <ValidationSurvey />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
