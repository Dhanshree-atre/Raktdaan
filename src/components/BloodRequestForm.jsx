import { useState } from 'react';
import toast from 'react-hot-toast';
import { Send } from 'lucide-react';

const BloodRequestForm = () => {
  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroup: '',
    units: '',
    hospital: '',
    contactName: '',
    phone: '',
    urgency: 'normal'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      toast.success('Blood request submitted successfully! We will notify nearby donors.', {
        duration: 4000,
      });
      setFormData({
        patientName: '',
        bloodGroup: '',
        units: '',
        hospital: '',
        contactName: '',
        phone: '',
        urgency: 'normal'
      });
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Patient Name</label>
          <input
            type="text"
            name="patientName"
            required
            value={formData.patientName}
            onChange={handleChange}
            className="input-field"
            placeholder="John Doe"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Blood Group Required</label>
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
          <label className="block text-sm font-medium text-slate-700 mb-1">Units Required</label>
          <input
            type="number"
            name="units"
            min="1"
            required
            value={formData.units}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., 2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Hospital / Location</label>
          <input
            type="text"
            name="hospital"
            required
            value={formData.hospital}
            onChange={handleChange}
            className="input-field"
            placeholder="City Hospital"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Contact Person Name</label>
          <input
            type="text"
            name="contactName"
            required
            value={formData.contactName}
            onChange={handleChange}
            className="input-field"
            placeholder="Jane Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Contact Phone Number</label>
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
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Urgency Level</label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="urgency"
              value="normal"
              checked={formData.urgency === 'normal'}
              onChange={handleChange}
              className="text-red-500 focus:ring-red-500"
            />
            <span className="ml-2 text-sm text-slate-700">Normal (Within 2-3 days)</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="urgency"
              value="urgent"
              checked={formData.urgency === 'urgent'}
              onChange={handleChange}
              className="text-red-500 focus:ring-red-500"
            />
            <span className="ml-2 text-sm text-red-600 font-medium">Urgent (Within 24 hours)</span>
          </label>
        </div>
      </div>

      <div className="pt-4">
        <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-3">
          <Send className="h-5 w-5" />
          Submit Blood Request
        </button>
      </div>
    </form>
  );
};

export default BloodRequestForm;
