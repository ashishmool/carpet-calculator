import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import Logo from './Logo';

const ConsentBanner: React.FC = () => {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    // Check if user has already given consent
    const hasConsented = localStorage.getItem('studio-consent');
    if (!hasConsented) {
      setShowConsent(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('studio-consent', 'accepted');
    setShowConsent(false);
  };

  const handleDecline = () => {
    localStorage.setItem('studio-consent', 'declined');
    setShowConsent(false);
  };

  if (!showConsent) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg transition-colors duration-300">
      <div className="container px-6 py-4 mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
                         <div className="flex-shrink-0">
               <Logo showText={false} size="md" />
             </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1 transition-colors duration-300">
                Privacy & Cookie Consent
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                We use cookies and similar technologies to enhance your experience on our website. 
                By continuing to use this site, you consent to our use of cookies. 
                <a href="/privacy" className="text-studio-primary hover:underline ml-1">
                  Learn more
                </a>
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleDecline}
              className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors duration-200 focus:outline-none"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="px-6 py-2 bg-studio-primary text-white text-sm font-medium rounded-full hover:bg-studio-primary/90 transition-colors duration-200 focus:outline-none"
            >
              Accept All
            </button>
            <button
              onClick={handleAccept}
              className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200 focus:outline-none"
              aria-label="Close consent banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsentBanner; 