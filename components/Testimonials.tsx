'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

interface Customer {
  id: number;
  name: string;
  role: string;
  image: string;
  x: number;
  y: number;
  size: number;
  delay: number;
}

export default function Testimonials() {
  const svgRef = useRef<SVGSVGElement>(null);

  const customers: Customer[] = [
    { id: 1, name: 'Alex', role: 'Designer', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', x: 10, y: 15, size: 50, delay: 0 },
    { id: 2, name: 'Sarah', role: 'Manager', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', x: 85, y: 10, size: 60, delay: 0.1 },
    { id: 3, name: 'Mike', role: 'Developer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', x: 75, y: 65, size: 55, delay: 0.2 },
    { id: 4, name: 'Lisa', role: 'Strategist', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', x: 20, y: 70, size: 45, delay: 0.3 },
    { id: 5, name: 'John', role: 'Lead', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', x: 85, y: 45, size: 65, delay: 0.4 },
  ];

  useEffect(() => {
    if (!svgRef.current) return;
    
    const svg = svgRef.current;
    const paths = svg.querySelectorAll('path');
    
    paths.forEach((path) => {
      const length = (path as SVGPathElement).getTotalLength();
      path.style.strokeDasharray = length.toString();
      path.style.strokeDashoffset = length.toString();
      
      path.animate(
        [
          { strokeDashoffset: length },
          { strokeDashoffset: 0 },
        ],
        {
          duration: 2500,
          fill: 'forwards',
          easing: 'ease-out',
          delay: 500,
        }
      );
    });
  }, []);

  return (
    <section className="relative py-20 sm:py-32 bg-gradient-to-b from-white via-purple-50 to-white overflow-hidden">
      {/* Animated Decorative Elements */}
      <div className="absolute -top-32 right-20 w-96 h-96 bg-gradient-to-br from-pink-400/40 via-purple-400/30 to-transparent rounded-full blur-3xl animate-float" />
      <div className="absolute -bottom-32 left-40 w-80 h-80 bg-gradient-to-tr from-cyan-400/30 to-blue-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.2s' }} />
      
      {/* Decorative SVG */}
      <svg
        ref={svgRef}
        className="absolute top-10 right-10 w-96 h-96 pointer-events-none opacity-60"
        viewBox="0 0 200 200"
        preserveAspectRatio="xMaxYMin slice"
      >
        <path
          d="M 180 20 Q 150 60 180 100"
          stroke="url(#testGrad1)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 170 40 Q 140 70 170 120"
          stroke="url(#testGrad2)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="testGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff1493" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ff69b4" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="testGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00bfff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#87ceeb" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-slide-in-down">
          <h2 className="text-5xl sm:text-6xl font-black text-foreground mb-4">
            What our customer
          </h2>
          <h2 className="text-5xl sm:text-6xl font-black">
            says <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-red-600">About Us</span>
          </h2>
        </div>

        {/* Testimonial Card with Floating Images */}
        <div className="relative max-w-3xl mx-auto mb-16 animate-scale-in">
          {/* Floating Customer Images */}
          <div className="absolute inset-0">
            {customers.map((customer) => (
              <div
                key={customer.id}
                className="absolute animate-float"
                style={{
                  left: `${customer.x}%`,
                  top: `${customer.y}%`,
                  width: customer.size,
                  height: customer.size,
                  animationDelay: `${customer.delay}s`,
                }}
              >
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-gradient-to-r from-purple-500 to-pink-500 shadow-2xl group hover:shadow-pink-400/50 transition-all duration-300 hover:scale-110">
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/30 z-10"></div>
                  <Image
                    src={customer.image}
                    alt={customer.name}
                    fill
                    className="object-cover"
                    sizes={`${customer.size}px`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Main Testimonial Card */}
          <div className="relative bg-gradient-to-br from-white/80 via-pink-50/50 to-purple-50/40 rounded-3xl p-10 sm:p-16 border border-white/60 backdrop-blur-md shadow-2xl hover:shadow-3xl hover:shadow-purple-400/30 transition-all duration-300">
            {/* Quote Icon */}
            <div className="flex justify-center mb-8">
              <svg
                className="w-14 h-14 text-purple-300 opacity-80"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.716-5-7-5m0 0C1.25 0 0 1.25 0 2.972V11c0 1.25.75 5 4.972 5C2.604 11 .75 10.1 .75 8.972V5.1" />
              </svg>
            </div>

            {/* Quote Text */}
            <p className="text-center text-gray-800 font-medium leading-relaxed mb-2 text-base sm:text-lg">
              Elementum delivered the site with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-bold">in-time timeline</span> as they requested. In the end, the client found a <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 font-bold">50% increase in traffic</span> with in days since its launch. They also had an impressive ability to use technologies that the company hasn&apos;t used, which have also proved to be easy to use and reliable.
            </p>

            {/* Quote Icon End */}
            <div className="flex justify-center mt-8">
              <svg
                className="w-14 h-14 text-purple-300 opacity-80 transform rotate-180"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.716-5-7-5m0 0C1.25 0 0 1.25 0 2.972V11c0 1.25.75 5 4.972 5C2.604 11 .75 10.1 .75 8.972V5.1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
