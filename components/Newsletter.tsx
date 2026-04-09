'use client';

import { useState } from 'react';
import { useRef, useEffect } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    
    const svg = svgRef.current;
    const paths = svg.querySelectorAll('path');
    
    paths.forEach((path, idx) => {
      const length = (path as SVGPathElement).getTotalLength();
      path.style.strokeDasharray = length.toString();
      path.style.strokeDashoffset = length.toString();
      
      path.animate(
        [
          { strokeDashoffset: length },
          { strokeDashoffset: 0 },
        ],
        {
          duration: 2000,
          fill: 'forwards',
          easing: 'ease-out',
          delay: idx * 200,
        }
      );
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-emerald-100 via-cyan-100 to-teal-100 py-20 sm:py-32 overflow-hidden">
      {/* Animated Decorative SVG */}
      <svg
        ref={svgRef}
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-2xl pointer-events-none opacity-70"
        viewBox="0 0 400 200"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 20 100 Q 100 20 200 100"
          stroke="url(#newsGrad1)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 200 100 Q 300 20 380 100"
          stroke="url(#newsGrad2)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="newsGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6347" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ffa07a" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="newsGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff8c00" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ff7f50" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      {/* Animated Floating Shapes */}
      <div className="absolute bottom-32 right-20 w-80 h-80 bg-gradient-to-br from-purple-400/40 to-pink-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '0.4s' }} />
      <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-yellow-300/30 to-orange-300/20 rounded-full blur-3xl animate-pulse-glow" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center animate-slide-in-up">
          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
            Subscribe to our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600">newsletter</span>
          </h2>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-gray-700 mb-12 font-medium animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            To make your stay special and even <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">more memorable</span>
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 animate-scale-in max-w-md mx-auto"
            style={{ animationDelay: '0.2s' }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 rounded-full bg-white/90 backdrop-blur-sm border-2 border-white/50 focus:border-emerald-500 focus:outline-none transition-all duration-300 text-gray-900 placeholder:text-gray-500 font-medium shadow-md"
              required
            />
            <button
              type="submit"
              className="px-10 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white rounded-full font-bold hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95 whitespace-nowrap shadow-md"
            >
              {subscribed ? '✓ Subscribed!' : 'Subscribe Now'}
            </button>
          </form>

          {/* Success Message */}
          {subscribed && (
            <p className="text-emerald-600 font-bold mt-6 animate-slide-in-up text-lg">
              🎉 Thank you for subscribing!
            </p>
          )}
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="mt-16 sm:mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-1 bg-gradient-to-r from-transparent via-gradient-to-r from-emerald-500 via-teal-500 to-transparent rounded-full" />
        </div>
      </div>
    </section>
  );
}
