import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';
import { baseUrl } from '../lib/base-url';
import { areas } from '../data/areas';
import MortgageCalculator from './MortgageCalculator';

const Footer = () => {
  return (
    <footer className="bg-[#0a131e] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <img
              src="/logo_with_words.png"
              alt="Adnan Khan Real Estate Group"
              className="h-10 w-auto mb-4"
            />
            <p className="font-body text-sm text-gray-400 leading-relaxed mb-1">
              Cambridge & Ontario's Premier Real Estate Specialist
            </p>
            <p className="font-body text-xs text-gray-500 leading-relaxed mb-6">
              Sales Representative, Shaw Realty Group, Brokerage
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/adnanmyidealrealtor/"
                target="_blank"
                rel="noreferrer"
                aria-label="Adnan Khan on Facebook"
                className="w-10 h-10 border border-gray-600 flex items-center justify-center hover:border-[#b7b7b7] hover:text-[#b7b7b7] transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/myidealrealtor_/"
                target="_blank"
                rel="noreferrer"
                aria-label="Adnan Khan on Instagram"
                className="w-10 h-10 border border-gray-600 flex items-center justify-center hover:border-[#b7b7b7] hover:text-[#b7b7b7] transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-light tracking-wider mb-4 text-[#b7b7b7]">
              Quick Links
            </h4>
            <ul className="space-y-2 list-none !p-0 !m-0" style={{ paddingLeft: '0 !important' }}>
              <li>
                <a href={`${baseUrl}/`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/about`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/buyers`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Buying a Home
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/sellers`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Selling Your Home
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/first-time-buyers`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  First-Time Buyers
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/investors`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Investors
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/areas`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Areas I Serve
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/guides`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Guides
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/blog`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/contact`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Areas I Serve */}
          <div>
            <h4 className="font-heading text-lg font-light tracking-wider mb-4 text-[#b7b7b7]">
              Areas I Serve
            </h4>
            <ul className="space-y-2 list-none !p-0 !m-0" style={{ paddingLeft: '0 !important' }}>
              {areas.map((area) => (
                <li key={area.slug}>
                  <a href={`${baseUrl}/areas/${area.slug}`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                    {area.name}
                  </a>
                </li>
              ))}
              <li>
                <a href={`${baseUrl}/areas`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  View All Areas
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-light tracking-wider mb-4 text-[#b7b7b7]">
              Services
            </h4>
            <ul className="space-y-2 list-none !p-0 !m-0" style={{ paddingLeft: '0 !important' }}>
              <li>
                <MortgageCalculator 
                  variant="link" 
                  className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors !no-underline"
                  style={{ color: 'var(--color-gray-400)' }}
                />
              </li>
              <li>
                <a href={`${baseUrl}/contact`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Home Evaluation
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/buyers`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Buyer Services
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/sellers`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Seller Services
                </a>
              </li>
              <li>
                <a href={`${baseUrl}/contact`} className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-light tracking-wider mb-4 text-[#b7b7b7]">
              Get in Touch
            </h4>
            <ul className="space-y-3 list-none !p-0 !m-0" style={{ paddingLeft: '0 !important' }}>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#b7b7b7] flex-shrink-0 mt-0.5" />
                <a
                  href="https://maps.google.com/?cid=2572326089795767621"
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors"
                >
                  Unit B-201, 215 Queen St W<br />
                  Cambridge, ON N3C 1G6
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-[#b7b7b7] flex-shrink-0 mt-0.5" />
                <a href="tel:+15195056111" className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  (519) 505-6111
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-[#b7b7b7] flex-shrink-0 mt-0.5" />
                <a href="mailto:a.khan@shawrealtygroup.com" className="font-body text-sm text-gray-400 hover:text-[#b7b7b7] transition-colors">
                  a.khan@shawrealtygroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 mt-8">
          <p className="font-body text-xs text-gray-500 mb-4">
            Adnan Khan is a Sales Representative registered with Shaw Realty Group, Brokerage, Unit B-201, 215 Queen St W, Cambridge, ON N3C 1G6. Brokerage independently owned and operated.
          </p>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-xs text-gray-500">
              © {new Date().getFullYear()} Adnan Khan Realty. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href={`${baseUrl}/privacy-policy`} className="font-body text-xs text-gray-500 hover:text-[#b7b7b7] transition-colors">
                Privacy Policy
              </a>
              <a href={`${baseUrl}/terms-of-service`} className="font-body text-xs text-gray-500 hover:text-[#b7b7b7] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
