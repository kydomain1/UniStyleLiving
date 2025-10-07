'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { CATEGORIES } from '@/types';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-12 h-12 luxury-gradient rounded-full flex items-center justify-center transform transition-transform group-hover:scale-110">
              <span className="text-white font-serif font-bold text-xl">USL</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-serif font-bold text-xl transition-colors ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              }`}>
                UniStyleLiving
              </span>
              <span className={`text-xs tracking-wider transition-colors ${
                isScrolled ? 'text-luxury-gold' : 'text-luxury-cream'
              }`}>
                LUXURY LIFESTYLE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`font-medium transition-colors hover:text-luxury-gold ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/blog" 
              className={`font-medium transition-colors hover:text-luxury-gold ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              }`}
            >
              Blog
            </Link>
            <Link 
              href="/about" 
              className={`font-medium transition-colors hover:text-luxury-gold ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              }`}
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className={`font-medium transition-colors hover:text-luxury-gold ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Search & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`transition-colors hover:text-luxury-gold ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              }`}
              aria-label="Search"
            >
              <FiSearch size={24} />
            </button>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden transition-colors hover:text-luxury-gold ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              }`}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="mt-4 animate-fadeIn">
            <form action="/blog" method="get" className="relative">
              <input
                type="text"
                name="search"
                placeholder="Search articles..."
                className="w-full px-6 py-3 rounded-full border-2 border-luxury-gold focus:outline-none focus:ring-2 focus:ring-luxury-gold"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 luxury-button py-2"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-white rounded-lg shadow-xl p-6 animate-fadeIn">
            <nav className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-luxury-charcoal font-medium hover:text-luxury-gold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/blog" 
                className="text-luxury-charcoal font-medium hover:text-luxury-gold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Blog
              </Link>
              <div className="border-t pt-2">
                <p className="text-sm font-semibold text-luxury-gold mb-2">Categories</p>
                {CATEGORIES.map((category) => (
                  <Link
                    key={category}
                    href={`/blog?category=${encodeURIComponent(category)}`}
                    className="block py-2 text-luxury-charcoal hover:text-luxury-gold transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {category}
                  </Link>
                ))}
              </div>
              <Link 
                href="/about" 
                className="text-luxury-charcoal font-medium hover:text-luxury-gold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="text-luxury-charcoal font-medium hover:text-luxury-gold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

