import { Link } from 'react-router-dom';
import { Droplet, Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Droplet className="h-6 w-6 text-red-500" />
              <span className="font-bold text-2xl tracking-tight text-white">
                RAKT<span className="text-red-500">DAAN</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-6">
              Connecting blood donors with those in need. Every drop counts, and you can be a hero today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/register" className="hover:text-red-400 transition-colors">Become a Donor</Link></li>
              <li><Link to="/request" className="hover:text-red-400 transition-colors">Request Blood</Link></li>
              <li><Link to="/about" className="hover:text-red-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-red-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-red-500 shrink-0" />
                <span>123 Medical Center, Health Avenue, Delhi 110001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-red-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-red-500 shrink-0" />
                <span>support@raktdaan.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
            <p className="text-sm text-slate-400 mb-4">Subscribe to our newsletter for updates and health tips.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-slate-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-red-500 w-full text-sm"
              />
              <button className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-r-lg transition-colors text-white font-medium text-sm">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} RAKTDAAN. All rights reserved.
          </p>
          <p className="text-sm text-slate-500 flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500" fill="currentColor" /> for humanity.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
