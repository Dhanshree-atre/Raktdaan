import { Link } from 'react-router-dom';
import { HeartPulse, ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-red-50 to-white -z-10"></div>
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-red-100 opacity-50 blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-32">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-600 font-medium text-sm mb-6 animate-fade-in">
            <HeartPulse className="h-4 w-4" />
            <span>Save a Life Today</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
            Be the reason for someone's <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">heartbeat</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            Join the RAKTDAAN community. Your single blood donation can save up to three lives. Register as a donor or request blood for an emergency in seconds.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/register" className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto text-lg py-3">
              Become a Donor
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/request" className="btn-secondary w-full sm:w-auto text-lg py-3">
              Request Blood
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
