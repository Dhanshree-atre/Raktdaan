import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { UserPlus } from 'lucide-react';

const DonorRegistration = ({ addDonor }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    location: '',
    phone: '',
    age: '',
    weight: '',
    lastDonated: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if(formData.age < 18) {
      toast.error('You must be at least 18 years old to donate blood.');
      return;
    }
    
    if(formData.weight < 50) {
      toast.error('You must weigh at least 50kg to donate blood.');
      return;
    }

    addDonor({
      name: formData.name,
      bloodGroup: formData.bloodGroup,
      location: formData.location,
      phone: formData.phone
    });

    toast.success('Registration successful! Thank you for becoming a donor.', {
      duration: 4000,
    });
    
    navigate('/');
  };

  return (
    <div className="py-12 bg-slate-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Register as a Donor</h1>
          <p className="text-slate-600 max-w-xl mx-auto">
            Your single donation can save up to 3 lives. Fill out the form below to join our community of lifesavers.
          </p>
        </div>

        <div className="card shadow-lg bg-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Rahul Sharma"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Blood Group</label>
                <select
                  name="bloodGroup"
                  required
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  className="input-field bg-white"
                >
                  <option value="">Select Group</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">City / Location</label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Delhi"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  pattern="[0-9]{10}"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="10-digit number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
                <input
                  type="number"
                  name="age"
                  required
                  min="18"
                  max="65"
                  value={formData.age}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Years (18-65)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  required
                  min="50"
                  value={formData.weight}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Min 50kg"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <label className="flex items-start gap-3">
                <input type="checkbox" required className="mt-1 h-4 w-4 text-red-600 focus:ring-red-500 border-slate-300 rounded" />
                <span className="text-sm text-slate-600">
                  I confirm that I am in good health and do not have any medical conditions that would prevent me from donating blood.
                  I agree to be contacted during emergencies.
                </span>
              </label>
            </div>

            <div className="pt-4">
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-lg">
                <UserPlus className="h-5 w-5" />
                Register Now
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DonorRegistration;
