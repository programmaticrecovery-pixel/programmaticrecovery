

import React from 'react';
import { Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';
const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2">
            <h3 className="text-[#1e3a8a] text-xl font-semibold uppercase tracking-wide mb-6">
              Programmatic Recovery
            </h3>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-md">
              At Programmatic Recovery, we specialize in the recovery of lost cryptocurrencies. Whether it's Bitcoin, Ethereum, or any other cryptocurrency that was mistakenly transferred or lost, our team of experts is here to help.
            </p>
            <p className="text-gray-400 text-sm">
              Copyright © Programmatic Recovery {year} All rights reserved
            </p>
          </div>

          {/* Column 2: Links */}
          <div>
            <h3 className="text-[#1e3a8a] text-lg font-medium mb-6">
              Links
            </h3>
            <ul className="space-y-4">
              <li>
                <Link href="/about" className="text-gray-500 hover:text-[#1e3a8a] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-500 hover:text-[#1e3a8a] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-500 hover:text-[#1e3a8a] transition-colors">
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Follow Us */}
          <div>
            <h3 className="text-[#1e3a8a] text-lg font-medium mb-6">
              Follow Us
            </h3>
            <div className="flex space-x-4">

              <Link 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#3b5998] flex items-center justify-center text-white hover:bg-[#2d4373] transition-colors"
                aria-label="Facebook" 
              >
                <span className="font-bold text-lg">Q</span>
              </Link>

              {/* Instagram */}
              <Link 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#c38d48] flex items-center justify-center text-white hover:bg-[#a6763a] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </Link>

              {/* Twitter */}
              <Link 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#4ea4f1] flex items-center justify-center text-white hover:bg-[#3a8cd6] transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} fill="currentColor" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);