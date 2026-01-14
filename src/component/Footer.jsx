import React from 'react'
import {
  Apple,
  Play,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";

const Footer = () => {
  return (
    <div>
      {/* Footer Component */}
      <footer id="footer" className="bg-gray-800 text-white pt-12 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
            {/* Brand Description */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <span className="text-2xl font-bold">
                  Easy<span className="text-orange-500">Rasta</span>
                </span>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Easy Rasta is your ultimate travel companion app for Pakistan. Track fuel prices, join travel events, monitor vehicle expenses, and earn XP on every journey. Travel smarter, connect deeper.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-orange-500 transition">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-300 hover:text-orange-500 transition">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-300 hover:text-orange-500 transition">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-orange-500 transition">Home</a></li>
                <li><a href="#" className="text-gray-300 hover:text-orange-500 transition">Features</a></li>
                <li><a href="#" className="text-gray-300 hover:text-orange-500 transition">How It Works</a></li>
                <li><a href="#" className="text-gray-300 hover:text-orange-500 transition">For You</a></li>
                <li><a href="#" className="text-gray-300 hover:text-orange-500 transition">Contact</a></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-orange-500 transition">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-orange-500 transition">Terms & Conditions</a></li>
                <li><a href="#" className="text-gray-300 hover:text-orange-500 transition">Cookie Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-orange-500 transition">Data Usage</a></li>
              </ul>
            </div>

            {/* App Download Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Download App</h3>
              <div className="space-y-4">
                <a href="#" className="flex items-center space-x-3 bg-gray-700 hover:bg-gray-600 rounded-lg p-3 transition">
                  <Play className="text-orange-500" size={24} />
                  <div>
                    <div className="text-sm">Get it on</div>
                    <div className="font-semibold">Google Play</div>
                  </div>
                </a>
                <a href="#" className="flex items-center space-x-3 bg-gray-700 hover:bg-gray-600 rounded-lg p-3 transition">
                  <Apple className="text-orange-500" size={24} />
                  <div>
                    <div className="text-sm">Download on the</div>
                    <div className="font-semibold">App Store</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Easy Rasta. All rights reserved. Made with ❤️ for travelers in India.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer