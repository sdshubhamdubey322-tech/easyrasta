import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Smartphone } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleHomeClick = (value) => {
    if (location.pathname !== "/") {
      navigate("/");
      document
        .getElementById(`${value}`)
        ?.scrollIntoView({ behavior: "smooth" });
    }else{
    setTimeout(() => {
      document
        .getElementById(`${value}`)
        ?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  }
  };
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">
              Easy<span className="text-orange-500">Rasta</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
             onClick={() => handleHomeClick("home")}
              className="font-medium text-gray-700 hover:text-orange-500 transition"
            >
              Home
            </button>
            <button
              onClick={() => handleHomeClick("features")}
              className="font-medium text-gray-700 hover:text-orange-500 transition"
            >
              Features
            </button>
            <button
              onClick={() => handleHomeClick("easyrasta")}
              className="font-medium text-gray-700 hover:text-orange-500 transition"
            >
              How It Works
            </button>
            <button
              onClick={() => handleHomeClick("whois")}
              className="font-medium text-gray-700 hover:text-orange-500 transition"
            >
              For You
            </button>
            <button
              onClick={() => handleHomeClick("footer")}
              className="font-medium text-gray-700 hover:text-orange-500 transition"
            >
              Download
            </button>
            <Link
              to="/contact"
              className="font-medium text-gray-700 hover:text-orange-500 transition py-2"
            >
              Contact Us
            </Link>
            <button
              onClick={() => handleHomeClick("abouteasy")}
              className="font-medium text-gray-700 hover:text-orange-500 transition"
            >
              About Easy Rasta
            </button>
            <button
              onClick={() => handleHomeClick("faq")}
              className="font-medium text-gray-700 hover:text-orange-500 transition"
            >
              FAQ
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-5 py-2.5 rounded-lg transition flex items-center space-x-2">
              <Smartphone size={18} />
              <span>Download App</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-4">
              <a
                href="#"
                className="font-medium text-gray-700 hover:text-orange-500 transition py-2"
              >
                Home
              </a>
              <a
                href="#"
                className="font-medium text-gray-700 hover:text-orange-500 transition py-2"
              >
                Features
              </a>
              <a
                href="#"
                className="font-medium text-gray-700 hover:text-orange-500 transition py-2"
              >
                How It Works
              </a>
              <a
                href="#"
                className="font-medium text-gray-700 hover:text-orange-500 transition py-2"
              >
                For You
              </a>
              <a
                href="#"
                className="font-medium text-gray-700 hover:text-orange-500 transition py-2"
              >
                Download
              </a>
              <a
                href="#"
                className="font-medium text-gray-700 hover:text-orange-500 transition py-2"
              >
                Contact Us
              </a>
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-5 py-3 rounded-lg transition w-full">
                Download App
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
