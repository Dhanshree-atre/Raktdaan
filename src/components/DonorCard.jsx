import { MapPin, Phone, User, Droplet } from 'lucide-react';

const DonorCard = ({ donor }) => {
  return (
    <div className="card group hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-slate-100 p-3 rounded-full text-slate-600">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-800">{donor.name}</h3>
            <div className="flex items-center text-sm text-slate-500 mt-1">
              <MapPin className="h-3 w-3 mr-1" />
              {donor.location}
            </div>
          </div>
        </div>
        <div className="bg-red-100 text-red-600 font-bold px-3 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <Droplet className="h-4 w-4" fill="currentColor" />
          {donor.bloodGroup}
        </div>
      </div>
      
      <div className="border-t border-slate-100 mt-4 pt-4">
        <a 
          href={`tel:${donor.phone}`} 
          className="flex items-center justify-center gap-2 w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg transition-colors font-medium text-sm"
        >
          <Phone className="h-4 w-4" />
          Contact Donor
        </a>
      </div>
    </div>
  );
};

export default DonorCard;
