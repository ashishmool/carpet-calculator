// App.tsx
import './index.css';
import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Pages
import Homepage from "./pages/homepage";
import CarpetCalculatorPage from "./pages/carpet-calculator";
import Settings from "./pages/settings";
import ThemeDemo from "./components/ThemeDemo";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import ConsentBanner from "./components/ConsentBanner";
import ThemeAnnouncer from "./components/ThemeAnnouncer";

// Context
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";


function App() {
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
          <Routes>
            <Route path="/" element={
              <>
                <Navbar />
                <main className="mb-0">
                <Homepage showToast={showToast} />
                </main>
                
                <Footer />
              </>
            } />
            
            <Route path="/carpet-calculator" element={
              <>
                <Navbar />
                <main className="pt-20 lg:pt-28">
                  <CarpetCalculatorPage showToast={showToast} />
                </main>
                <Footer />
              </>
            } />
            
            <Route path="/settings" element={
              <>
                <Navbar />
                <main className="pt-20 lg:pt-28">
                  <Settings showToast={showToast} />
                </main>
                <Footer />
              </>
            } />
            <Route path="/theme-demo" element={
              <>
                <Navbar />
                <main className="pt-20 lg:pt-28">
                  <ThemeDemo />
                </main>
                <Footer />
              </>
            } />
          </Routes>
          {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
          <ConsentBanner />
          <ThemeAnnouncer />
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;