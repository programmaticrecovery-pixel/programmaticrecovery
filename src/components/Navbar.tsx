
'use client'
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from '../assets/images/logo-recover.png'
import Image from "next/image";

const Navbar = () => {
  const pathName = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null)
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleClickOutside = (e: React.MouseEvent) => {

      if(isMenuOpen && menuRef.current && !menuRef.current.contains(e.target as Node)){
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside as any)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside as any)
    }
  }, [isMenuOpen])

  useEffect(() => {
      setIsMenuOpen(false)
  }, [pathName])

  return (
    <nav ref={menuRef} className="w-full py-4 bg-white md:bg-black/90 shadow-sm transition-colors duration-300">
      
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Left Side: Logo */}
          <div className="shrink-0">
            <Link href="/" className="text-blue-700 font-bold text-lg tracking-wide uppercase hover:opacity-80">
            <Image
            src={logo}
            alt="programmatic recovery logo"
            className="w-fit h-[4rem] object-contain"
            />
            </Link>
          </div>

          {/* Right Side: Desktop Menu (Hidden on Mobile) */}
          <div className="hidden md:flex space-x-8">
            <Link href="/about" className="text-white hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-white hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors">
              Contact
            </Link>
            <Link href="#services" className="text-white hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors">
              Services
            </Link>
          </div>

          {/* Right Side: Mobile Icons (Hidden on Desktop) */}
          <div className="flex items-center md:hidden space-x-4">
            {/* User Profile Icon */}
            <button className="text-gray-800 hover:text-blue-700 focus:outline-none">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </button>

            {/* Hamburger Menu Icon */}
            <button 
              onClick={toggleMenu} 
              className="text-gray-800 hover:text-blue-700 focus:outline-none"
            >
              {isMenuOpen ? (
                // Close (X) Icon
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger Lines Icon
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M3 5a1 1 0 011-1h16a1 1 0 110 2H4a1 1 0 01-1-1zm0 7a1 1 0 011-1h16a1 1 0 110 2H4a1 1 0 01-1-1zm0 7a1 1 0 011-1h16a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu (Conditional Rendering) */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="flex flex-col">
            <Link 
              href="/about" 
              className="block px-4 py-4 text-base font-medium text-blue-600 border-b border-gray-100 hover:bg-gray-50"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="block px-4 py-4 text-base font-medium text-blue-600 border-b border-gray-100 hover:bg-gray-50"
            >
              Contact
            </Link>
            <Link 
              href="#services" 
              className="block px-4 py-4 text-base font-medium text-blue-600 border-b border-gray-100 hover:bg-gray-50"
            >
              Services
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default React.memo(Navbar);
