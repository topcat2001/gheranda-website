import React from 'react';
import { Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-[#faf7f2] mt-auto py-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center justify-center space-y-4">
          <a 
            href="https://instagram.com/gherandayoga" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-yellow-600 hover:text-yellow-700 transition-colors"
          >
            <Instagram className="h-5 w-5" />
            <span className="text-sm">Check us out on Instagram</span>
          </a>
          <div className="flex flex-wrap justify-center items-center gap-8">
            <img
              src="/rys-200.png"
              alt="RYS 200 Yoga Alliance Certification"
              className="h-16 w-auto"
            />
            <img
              src="/e-ryt-500.png"
              alt="E-RYT 500 Yoga Alliance Certification"
              className="h-16 w-auto"
            />
            <img
              src="/yacep.png"
              alt="YACEP Yoga Alliance Certification"
              className="h-16 w-auto"
            />
          </div>
          <nav aria-label="Website policies" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-gray-700">
            <Link className="hover:text-yellow-700 underline underline-offset-4" to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link className="hover:text-yellow-700 underline underline-offset-4" to="/privacy-policy">Privacy Policy</Link>
            <Link className="hover:text-yellow-700 underline underline-offset-4" to="/refund-cancellation-policy">Refund &amp; Cancellation Policy</Link>
            <Link className="hover:text-yellow-700 underline underline-offset-4" to="/contact">Contact</Link>
          </nav>
          <p className="text-sm text-gray-600 text-center">
            © {new Date().getFullYear()} Gheranda Institute. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};