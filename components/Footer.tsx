'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

export default function Footer() {
  const sections: FooterSection[] = [
    {
      title: 'Company',
      links: [
        { label: 'Home', href: '#' },
        { label: 'Studio', href: '#' },
        { label: 'Service', href: '#' },
        { label: 'Blog', href: '#' },
      ],
    },
    {
      title: 'Terms & Policies',
      links: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms & Conditions', href: '#' },
        { label: 'Explore', href: '#' },
        { label: 'Accessibility', href: '#' },
      ],
    },
    {
      title: 'Follow Us',
      links: [
        { label: 'Instagram', href: '#' },
        { label: 'LinkedIn', href: '#' },
        { label: 'Youtube', href: '#' },
        { label: 'Twitter', href: '#' },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: '168 Fusion St, STE 20 Chicago, IL 63605', href: '#' },
        { label: '(123) 4567890000', href: 'tel:' },
        { label: 'info@elementum.com', href: 'mailto:' },
      ],
    },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-emerald-100/50 via-white to-gray-50 pt-20 sm:pt-32 pb-8 overflow-hidden">
      {/* Animated Decorative Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-400/40 to-transparent rounded-full blur-3xl -z-10 animate-float" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-cyan-400/30 to-transparent rounded-full blur-3xl -z-10 animate-float" style={{ animationDelay: '0.8s' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 sm:mb-16">
          {sections.map((section, index) => (
            <div
              key={index}
              className="animate-slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="font-black text-gray-900 mb-6 text-xs uppercase tracking-widest bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {section.title}
              </h3>
              <ul className="space-y-4">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-700 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-medium"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-2 bg-gradient-to-r from-transparent via-gradient-to-r from-purple-500 via-pink-500 to-transparent rounded-full my-12 sm:my-16" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <p className="text-sm text-gray-700 font-medium animate-slide-in-up">
            &copy;2023 <span className="font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Elementum</span>. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4 animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            {['Instagram', 'LinkedIn', 'Twitter', 'Facebook'].map((social, index) => (
              <a
                key={social}
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-125 text-sm font-bold hover:rotate-12"
                title={social}
              >
                {social.charAt(0)}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 text-white flex items-center justify-center shadow-2xl hover:shadow-pink-500/50 hover:scale-125 transition-all duration-300 animate-scale-in z-40 group"
        aria-label="Back to top"
      >
        <svg
          className="w-6 h-6 transform group-hover:-translate-y-1 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </footer>
  );
}
