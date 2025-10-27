import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Prisha Foundation</h1>
              <p className="text-sm text-gray-600">Speech Therapy Clinic</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              About Us
            </Link>
            <Link to="/services" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Services
            </Link>
            <Link to="/testimonials" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Testimonials
            </Link>
            <Link to="/resources" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Resources
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Contact
            </Link>
            <Link 
              to="/booking" 
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Book Appointment
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-primary-600 focus:outline-none focus:text-primary-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 rounded-lg mt-2">
              <Link to="/" className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium">
                Home
              </Link>
              <Link to="/about" className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium">
                About Us
              </Link>
              <Link to="/services" className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium">
                Services
              </Link>
              <Link to="/testimonials" className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium">
                Testimonials
              </Link>
              <Link to="/resources" className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium">
                Resources
              </Link>
              <Link to="/contact" className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium">
                Contact
              </Link>
              <Link 
                to="/booking" 
                className="block px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium text-center"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
