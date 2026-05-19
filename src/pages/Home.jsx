import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import DonorCard from '../components/DonorCard';
import { ArrowRight, Shield, Clock, Users } from 'lucide-react';

const Home = ({ donors }) => {
  return (
    <div className="animate-fade-in">
      <HeroSection />

      {/* Stats / Features Section */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 card">
              <div className="bg-red-100 p-4 rounded-full text-red-600 mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Safe & Secure</h3>
              <p className="text-slate-500">Your data is protected. We connect you directly with donors securely.</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 card">
              <div className="bg-red-100 p-4 rounded-full text-red-600 mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Real-time Requests</h3>
              <p className="text-slate-500">Instant SOS alerts and real-time updates for urgent blood needs.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 card">
              <div className="bg-red-100 p-4 rounded-full text-red-600 mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Growing Community</h3>
              <p className="text-slate-500">Join thousands of active donors ready to help in emergencies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Donors Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Recent Donors</h2>
              <p className="text-slate-500">Heroes who recently joined our community</p>
            </div>
            <Link to="/about" className="hidden sm:flex items-center text-red-600 font-medium hover:text-red-700 transition-colors">
              View all
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {donors.slice(0, 6).map((donor) => (
              <DonorCard key={donor.id} donor={donor} />
            ))}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link to="/about" className="inline-flex items-center text-red-600 font-medium hover:text-red-700 transition-colors">
              View all donors
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
