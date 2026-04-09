'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-white via-blue-50 to-white backdrop-blur-lg border-b border-gray-200/50 shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
        {/* Logo - Enhanced with Gradient */}
        <Link href="/" className="flex items-center gap-3 animate-slide-in-down group">
          <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center shadow-lg group-hover:shadow-pink-500/50 transition-all duration-300 group-hover:scale-110">
            <span className="text-white font-black text-lg">E</span>
            <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <span className="font-black text-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">Elementum</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12">
          {['Home', 'Studio', 'Services', 'Contact', 'FAQs'].map((item, index) => (
            <Link
              key={item}
              href="#"
              className="text-sm font-semibold text-gray-700 relative group transition-colors animate-slide-in-down hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </div>

        {/* CTA Button + Mobile Menu Button */}
        <div className="flex items-center gap-4">
          <button className="hidden md:inline-block px-6 py-2 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white font-semibold rounded-full shadow-lg hover:shadow-pink-500/50 transition-all duration-300 hover:scale-105 animate-slide-in-down" style={{ animationDelay: '0.5s' }}>
            Get Started
          </button>
          
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-gradient-to-b from-white to-blue-50 animate-slide-in-down">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {['Home', 'Studio', 'Services', 'Contact', 'FAQs'].map((item, idx) => (
              <Link
                key={item}
                href="#"
                className="text-sm font-semibold text-gray-700 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 py-3 border-b border-gray-100 last:border-b-0 transition-all"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                {item}
              </Link>
            ))}
            <button className="mt-4 w-full px-6 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white font-semibold rounded-full shadow-lg hover:shadow-pink-500/50 transition-all duration-300">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
