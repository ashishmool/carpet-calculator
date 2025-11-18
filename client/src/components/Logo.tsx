import React from 'react';
import { useTheme } from '../context/ThemeContext';
import studioLogoLight from '../assets/web-logo-l.svg';
import studioLogoDark from '../assets/web-logo-d.svg';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'navbar';
  textColor?: string;
  invertTheme?: boolean;
}

const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  showText = false, 
  size = 'md',
  textColor = 'text-gray-800 dark:text-white',
  invertTheme = false
}) => {
  const { isDarkMode } = useTheme();

  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-16',
    xl: 'h-20',
    navbar: 'h-12 lg:h-16' // Smaller on mobile, larger on desktop
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <img 
        src={invertTheme ? (isDarkMode ? studioLogoLight : studioLogoDark) : (isDarkMode ? studioLogoDark : studioLogoLight)} 
        alt="Carpet Studio Logo" 
        className={`${sizeClasses[size]} w-auto transition-all duration-300 object-contain`}
      />
      {showText && (
        <div className="hidden sm:block">
          <h3 className={`font-bold text-xl ${textColor} transition-colors duration-300`}>
            Carpet Studio
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wider uppercase">
            Bespoke Carpets & Interiors
          </p>
        </div>
      )}
    </div>
  );
};

export default Logo; 