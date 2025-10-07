'use client';

import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { CATEGORIES } from '@/types';

export default function Footer() {
  return (
    <footer className="bg-luxury-darkCharcoal text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-12 h-12 luxury-gradient rounded-full flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">USL</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl">UniStyleLiving</span>
                <span className="text-xs tracking-wider text-luxury-gold">LUXURY LIFESTYLE</span>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Your premier destination for sophisticated living, luxury insights, and premium product recommendations.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold transition-all duration-300 transform hover:scale-110"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold transition-all duration-300 transform hover:scale-110"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold transition-all duration-300 transform hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href="https://pinterest.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold transition-all duration-300 transform hover:scale-110"
                aria-label="Pinterest"
              >
                <FaPinterestP />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold transition-all duration-300 transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center hover:bg-luxury-gold transition-all duration-300 transform hover:scale-110"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-6 text-luxury-gold">Categories</h3>
            <ul className="space-y-3">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link 
                    href={`/blog?category=${encodeURIComponent(category)}`}
                    className="text-gray-400 hover:text-luxury-gold transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-6 text-luxury-gold">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#join-community" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Join Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-6 text-luxury-gold">Stay Updated</h3>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for exclusive insights and luxury lifestyle tips.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 rounded-md bg-luxury-charcoal border border-luxury-gold/30 focus:border-luxury-gold focus:outline-none text-white"
              />
              <button
                type="submit"
                className="w-full luxury-button"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-luxury-gold/20 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} UniStyleLiving. All rights reserved. Designed for sophisticated living.</p>
        </div>
      </div>
    </footer>
  );
}

