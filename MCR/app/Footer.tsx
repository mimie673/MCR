'use client';

import Link from 'next/link';
import { FiMapPin, FiPhone, FiGlobe, FiHome, FiActivity, FiFileText, FiDroplet } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer id="contact" className="bg-blue-900 text-white py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <FiMapPin className="mt-1 mr-3 flex-shrink-0" size={18} />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-blue-200">Behind FDH Bank, Zomba, Malawi</p>
                  <p className="text-blue-200">Zomba, Malawi</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <FiPhone className="mr-3 flex-shrink-0" size={18} />
                <div>
                  <p className="font-medium">Mobile</p>
                  <a href="tel:0999467636" className="text-blue-200 hover:underline">0999 46 76 36</a>
                </div>
              </div>
              
              <div className="flex items-center">
                <FiGlobe className="mr-3 flex-shrink-0" size={18} />
                <div>
                  <p className="font-medium">Website</p>
                  <a 
                    href="http://www.murhesocarrental.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-200 hover:underline"
                  >
                    www.murhesocarrental.com
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <FiHome className="mr-2" size={16} />
                <Link href="/" className="text-blue-200 hover:underline flex-1">Home</Link>
              </li>
              <li className="flex items-center">
                <FiActivity className="mr-2" size={16} />
                <Link href="/dashboard" className="text-blue-200 hover:underline flex-1">Dashboard</Link>
              </li>
              <li className="flex items-center">
                <FiFileText className="mr-2" size={16} />
                <Link href="/forms/trip-sheet" className="text-blue-200 hover:underline flex-1">Trip Sheet</Link>
              </li>
              <li className="flex items-center">
                <FiDroplet className="mr-2" size={16} />
                <Link href="/forms/fuel-log" className="text-blue-200 hover:underline flex-1">Fuel Log</Link>
              </li>
            </ul>
          </div>
          
          {/* Service Area */}
          <div>
            <h3 className="text-xl font-bold mb-4">Service Area</h3>
            <p className="text-blue-200">Zomba, Malawi and surrounding areas</p>
            <div className="mt-4">
              <p className="text-sm text-blue-300">More contact information coming soon...</p>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-blue-800 mt-10 pt-6 text-center text-blue-300">
          <p>© {new Date().getFullYear()} Murheso Car Rental. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
