import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className=" w-full bg-white text-gray-300 pt-12 pb-6 ">
      <div className=" mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-blue-500">MediSlot</h2>
          <p className="mt-2 text-sm text-gray-400">
            Simplifying healthcare. Book doctor appointments easily and manage your health in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-gray-600 mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link to="/doctors" className="hover:text-blue-400 transition">All Doctors</Link></li>
            <li><Link to="/about" className="hover:text-blue-400 transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400 transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-gray-600 mb-3">Support</h3>
          <ul className="space-y-2">
            <li><Link to="/faq" className="hover:text-blue-400 transition">FAQ</Link></li>
            <li><Link to="/privacy" className="hover:text-blue-400 transition">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-blue-400 transition">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact + Social */}
        <div>
          <h3 className="text-lg font-semibold text-gray-600 mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-blue-400"/>
              <span>123 Health Street, New Delhi, India</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-blue-400" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-blue-400" />
              <span>support@medislot.com</span>
            </li>
          </ul>

          {/* Social Media */}
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-blue-400"><Facebook /></a>
            <a href="#" className="hover:text-blue-400"><Twitter /></a>
            <a href="#" className="hover:text-blue-400"><Linkedin /></a>
            <a href="#" className="hover:text-blue-400"><Instagram /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} MediSlot. All rights reserved.
      </div>
    </footer>
  );
}
