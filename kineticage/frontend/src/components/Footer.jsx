import { Link } from 'react-router-dom';
import { Activity, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => (
  <footer className="bg-sage-900 text-sage-200 mt-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <div className="flex items-center gap-2 font-display font-semibold text-xl text-white mb-3">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-sage-600">
            <Activity size={18} />
          </span>
          KineticAge
        </div>
        <p className="text-sm text-sage-300 leading-relaxed">
          Movement and wellness care built around the pace of later life &mdash; gentle, dignified, and easy to book.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-white mb-3 text-sm tracking-wide uppercase">Explore</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/services" className="hover:text-white">Our Services</Link></li>
          <li><Link to="/about" className="hover:text-white">About Us</Link></li>
          <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          <li><Link to="/register" className="hover:text-white">Book a Slot</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-white mb-3 text-sm tracking-wide uppercase">Services</h4>
        <ul className="space-y-2 text-sm text-sage-300">
          <li>Physiotherapy Session</li>
          <li>Senior Yoga Program</li>
          <li>Mobility Assessment</li>
          <li>Mental Wellness Session</li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-white mb-3 text-sm tracking-wide uppercase">Get in touch</h4>
        <ul className="space-y-2 text-sm text-sage-300">
          <li className="flex items-center gap-2"><Phone size={14} /> +91 90000 00000</li>
          <li className="flex items-center gap-2"><Mail size={14} /> care@kineticage.com</li>
          <li className="flex items-center gap-2"><MapPin size={14} /> Kolkata, West Bengal, India</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-sage-800 py-4 text-center text-xs text-sage-400">
      © {new Date().getFullYear()} KineticAge Wellness. All rights reserved.
    </div>
  </footer>
);

export default Footer;
