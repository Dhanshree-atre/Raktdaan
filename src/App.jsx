import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SOSAlert from './components/SOSAlert';
import Home from './pages/Home';
import DonorRegistration from './pages/DonorRegistration';
import BloodRequest from './pages/BloodRequest';
import About from './pages/About';
import Contact from './pages/Contact';

// Initial dummy data
const initialDonors = [
  { id: 1, name: 'Rahul Sharma', bloodGroup: 'O+', location: 'Delhi', phone: '9876543210' },
  { id: 2, name: 'Priya Patel', bloodGroup: 'A+', location: 'Mumbai', phone: '9876543211' },
  { id: 3, name: 'Amit Kumar', bloodGroup: 'B-', location: 'Bangalore', phone: '9876543212' },
];

function App() {
  const [donors, setDonors] = useState(initialDonors);

  const addDonor = (newDonor) => {
    setDonors([...donors, { ...newDonor, id: donors.length + 1 }]);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home donors={donors} />} />
          <Route path="/register" element={<DonorRegistration addDonor={addDonor} />} />
          <Route path="/request" element={<BloodRequest />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <SOSAlert />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
