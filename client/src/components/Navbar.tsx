import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, User, Settings, LogOut } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, currentUser, logout } = useAuth();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isProfileOpen && !(event.target as Element).closest('.profile-dropdown')) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isProfileOpen]);

  const navItems = [
    { to: '/', label: 'Home', key: 'home' },
    { to: '/carpet-calculator', label: 'Carpet Calculator', key: 'carpet-calculator' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-white shadow dark:bg-gray-800 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100' : ''
        }`}
      >
        <div className="container px-4 sm:px-6 py-3 mx-auto">
          <div className="lg:flex lg:items-center lg:justify-between">
            {/* Mobile Layout */}
            <div className="lg:hidden">
              <div className="flex items-center">
                {/* Left: Logo */}
                <div className="w-1/2 flex items-center">
                  <Link to="/" className="flex items-center group focus:outline-none h-full">
                    <Logo showText={false} size="navbar" />
                  </Link>
                </div>

                {/* Right Controls (Removed Login) */}
                <div className="w-1/2 flex items-center justify-end space-x-3">
                  <div className="relative z-10">
                    <ThemeToggle />
                  </div>

                  {/* User Avatar (only if logged in) */}
                  {isAuthenticated && (
                    <div className="relative profile-dropdown">
                      <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center text-gray-700 dark:text-gray-200 hover:text-studio-primary transition-colors duration-300"
                      >
                        <div className="w-8 h-8 bg-studio-primary rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md">
                          {currentUser?.name?.charAt(0) || 'U'}
                        </div>
                      </button>

                      {/* Profile Dropdown */}
                      {isProfileOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                          <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{currentUser?.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{currentUser?.email}</p>
                          </div>

                          <Link
                            to="/dashboard"
                            className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <User className="w-4 h-4 mr-3" /> Profile
                          </Link>

                          <Link
                            to="/settings"
                            className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <Settings className="w-4 h-4 mr-3" /> Settings
                          </Link>

                          <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
                            <button
                              onClick={handleLogout}
                              className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                            >
                              <LogOut className="w-4 h-4 mr-3" /> Logout
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Mobile Menu Toggle */}
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    type="button"
                    className="text-gray-500 dark:text-gray-200 hover:text-gray-600 dark:hover:text-gray-400"
                  >
                    {!isOpen ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden lg:flex lg:items-center lg:justify-between w-full">
              <Link to="/" className="flex items-center group focus:outline-none h-full">
                <Logo showText={false} size="navbar" />
              </Link>

              <div className="flex items-center space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.key}
                    to={item.to}
                    className={`text-gray-700 dark:text-gray-200 hover:text-studio-primary relative group ${
                      isActive(item.to) ? 'text-studio-primary' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Desktop Right Controls (Login Removed) */}
              <div className="flex items-center space-x-3">
                <ThemeToggle />

                {isAuthenticated && (
                  <div className="relative profile-dropdown">
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center space-x-2 text-gray-700 dark:text-gray-200 hover:text-studio-primary"
                    >
                      <div className="w-8 h-8 bg-studio-primary rounded-full flex items-center justify-center text-white font-semibold">
                        {currentUser?.name?.charAt(0) || 'U'}
                      </div>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isProfileOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                        <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{currentUser?.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{currentUser?.email}</p>
                        </div>

                        <Link
                          to="/dashboard"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <User className="w-4 h-4 mr-3" /> Profile
                        </Link>

                        <Link
                          to="/settings"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <Settings className="w-4 h-4 mr-3" /> Settings
                        </Link>

                        <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
                          <button
                            onClick={handleLogout}
                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <LogOut className="w-4 h-4 mr-3" /> Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`${isOpen ? 'block' : 'hidden'} lg:hidden`}>

            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.key}
                    to={item.to}
                    className={`px-3 py-2 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-studio-primary relative group focus:outline-none rounded-lg ${
                      isActive(item.to) ? 'text-studio-primary bg-studio-primary/10' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar; 