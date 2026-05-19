import BloodRequestForm from '../components/BloodRequestForm';

const BloodRequest = () => {
  return (
    <div className="py-12 bg-slate-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Request Blood</h1>
          <p className="text-slate-600 max-w-xl mx-auto">
            If you or a loved one needs blood, please fill out the form below. We will notify registered donors in your area immediately.
          </p>
        </div>

        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 mb-8">
          <h3 className="text-red-800 font-bold mb-2">Emergency Information</h3>
          <p className="text-red-700 text-sm">
            For extreme emergencies requiring immediate attention, please use the SOS button floating on the bottom right of your screen. 
            This form is for planned surgeries or non-immediate requirements (within 24-48 hours).
          </p>
        </div>

        <div className="card shadow-lg bg-white p-8">
          <BloodRequestForm />
        </div>
      </div>
    </div>
  );
};

export default BloodRequest;
