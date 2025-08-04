import React, { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-[#204080]">
              Elite Physiotherapy
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-[#204080] transition-colors duration-300">
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-[#204080] transition-colors duration-300">
              About
            </a>
            <a href="#services" className="text-gray-700 hover:text-[#204080] transition-colors duration-300">
              Services
            </a>
            <a href="#team" className="text-gray-700 hover:text-[#204080] transition-colors duration-300">
              Our Specialists
            </a>
            <a href="#branches" className="text-gray-700 hover:text-[#204080] transition-colors duration-300">
              Locations
            </a>
            <a href="#contact" className="text-gray-700 hover:text-[#204080] transition-colors duration-300">
              Contact
            </a>
          </nav>

          {/* CTA Button & Phone */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center text-[#204080]">
              <Phone size={16} className="mr-2" />
              <span className="text-sm font-medium">(555) 123-4567</span>
            </div>
            <Button className="bg-[#204080] hover:bg-[#2E5AAC] text-white px-6 py-2 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
              Book Appointment
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-[#204080] transition-colors duration-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-[#204080] transition-colors duration-300">
                Home
              </a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-[#204080] transition-colors duration-300">
                About
              </a>
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-[#204080] transition-colors duration-300">
                Services
              </a>
              <a href="#team" className="block px-3 py-2 text-gray-700 hover:text-[#204080] transition-colors duration-300">
                Our Specialists
              </a>
              <a href="#branches" className="block px-3 py-2 text-gray-700 hover:text-[#204080] transition-colors duration-300">
                Locations
              </a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-[#204080] transition-colors duration-300">
                Contact
              </a>
              <div className="px-3 py-2">
                <div className="flex items-center text-[#204080] mb-2">
                  <Phone size={16} className="mr-2" />
                  <span className="text-sm font-medium">(555) 123-4567</span>
                </div>
                <Button className="w-full bg-[#204080] hover:bg-[#2E5AAC] text-white py-2 rounded-lg transition-all duration-300">
                  Book Appointment
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;