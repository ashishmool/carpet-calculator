import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Clock, 
  MapPin, 
  Phone, 
  Mail,
  Instagram,
  Calendar,
  Heart
} from 'lucide-react';
import HeroSection from '../components/HeroSection';



interface HomepageProps {
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const Homepage: React.FC<HomepageProps> = ({ showToast }) => {
  return (
    <div className="mt-12 mb-0">
      {/* <div className="min-h-screen"></div> */}
      {/* Hero Section */}
    
        <HeroSection />
      

    
    </div>
  );
};

export default Homepage;