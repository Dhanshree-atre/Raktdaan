import { useState } from 'react';
import { PhoneCall, X } from 'lucide-react';
import toast from 'react-hot-toast';

const SOSAlert = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSOS = () => {
    toast.error('Emergency alert sent! Nearby donors have been notified.', {
      duration: 5000,
      icon: '🚨',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-xl shadow-red-500/30 transition-all hover:scale-110 active:scale-95 z-40 group"
        aria-label="Emergency SOS"
      >
        <PhoneCall className="h-6 w-6 group-hover:animate-ping absolute opacity-20" />
        <PhoneCall className="h-6 w-6 relative z-10" />
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl relative">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="text-center mb-6">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                <PhoneCall className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Emergency Blood Request</h3>
              <p className="text-sm text-slate-500">
                Are you sure you want to trigger an emergency SOS? This will alert all registered donors in your vicinity immediately.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setIsOpen(false)}
                className="btn-secondary py-3"
              >
                Cancel
              </button>
              <button 
                onClick={handleSOS}
                className="btn-primary py-3"
              >
                Yes, Alert Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SOSAlert;
