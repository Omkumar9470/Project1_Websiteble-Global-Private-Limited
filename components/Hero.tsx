'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

interface FloatingImage {
  id: number;
  src: string;
  x: number;
  y: number;
  size: number;
  delay: number;
}

export default function Hero() {
  const svgRef = useRef<SVGSVGElement>(null);
  
  // Sample team member images
  const floatingImages: FloatingImage[] = [
    { id: 1, src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', x: 10, y: 10, size: 70, delay: 0 },
    { id: 2, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', x: 15, y: 50, size: 60, delay: 0.2 },
    { id: 3, src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', x: 85, y: 20, size: 80, delay: 0.4 },
    { id: 4, src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', x: 80, y: 60, size: 75, delay: 0.6 },
    { id: 5, src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', x: 50, y: 75, size: 65, delay: 0.8 },
  ];

  // Draw decorative SVG curves
  useEffect(() => {
    if (!svgRef.current) return;
    
    const svg = svgRef.current;
    const paths = svg.querySelectorAll('path');
    
    paths.forEach((path, index) => {
      const length = (path as SVGPathElement).getTotalLength();
      path.style.strokeDasharray = length.toString();
      path.style.strokeDashoffset = length.toString();
      
      path.animate(
        [
          { strokeDashoffset: length },
          { strokeDashoffset: 0 },
        ],
        {
          duration: 2500 + index * 300,
          fill: 'forwards',
          easing: 'ease-out',
        }
      );
    });
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-white via-blue-50 to-pink-50 flex items-center overflow-hidden pt-20">
      {/* Animated Background Shapes */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/30 via-pink-400/20 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute -bottom-32 -left-32 w-72 h-72 bg-gradient-to-tr from-cyan-400/20 via-blue-400/15 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-to-l from-yellow-300/20 to-transparent rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '0.5s' }} />

      {/* Decorative SVG Background with Curves */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Main curved lines */}
        <path
          d="M 0 150 Q 300 80 600 120 T 1200 100"
          stroke="url(#heroGradient1)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M -50 400 Q 250 350 550 380 T 1250 420"
          stroke="url(#heroGradient2)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 100 700 Q 400 650 700 700 T 1100 680"
          stroke="url(#heroGradient3)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        
        <defs>
          <linearGradient id="heroGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff1493" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#ff69b4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffb6c1" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="heroGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00bfff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#87ceeb" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="heroGradient3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff6347" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffa07a" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-5xl">
          {/* Main Heading with Enhanced Styling */}
          <div className="mb-8 animate-slide-in-up">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-foreground mb-6 leading-tight tracking-tight">
              The <span className="inline-block relative">
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 animate-pulse-glow">
                  thinkers
                </span>
              </span> and{' '}
              <span className="inline-block relative">
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
                  doers
                </span>
              </span> were changing the status <span className="relative">
                <span className="text-emerald-600 font-black">Quo</span>
                <div className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-yellow-300 via-green-300 to-transparent rounded-full blur-sm opacity-70"></div>
              </span> with
            </h1>
          </div>

          {/* Subheading with Icon */}
          <div className="flex items-center gap-3 mb-12 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full px-4 py-2 text-white text-sm font-semibold shadow-lg">
              <span className="text-base">🎨</span>
              Creative Excellence
            </div>
          </div>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-700 mb-12 max-w-3xl leading-relaxed animate-slide-in-up font-medium" style={{ animationDelay: '0.3s' }}>
            We are a team of strategists, designers, communicators, researchers. <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-bold">Together, we believe that progress</span> only happens when you refuse to play things safe.
          </p>

          {/* Floating Images Grid - Larger and More Dynamic */}
          <div className="relative h-96 mb-8 animate-scale-in" style={{ animationDelay: '0.4s' }}>
            {floatingImages.map((img) => (
              <div
                key={img.id}
                className="absolute animate-float group"
                style={{
                  left: `${img.x}%`,
                  top: `${img.y}%`,
                  width: img.size,
                  height: img.size,
                  animationDelay: `${img.delay}s`,
                }}
              >
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-gradient-to-r from-purple-500 to-pink-500 shadow-2xl group-hover:shadow-pink-400/50 transition-all duration-300 group-hover:scale-110">
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20 z-10"></div>
                  <Image
                    src={img.src}
                    alt="Team member"
                    fill
                    className="object-cover"
                    sizes={`${img.size}px`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Icon Badges */}
      <div className="absolute top-32 right-16 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: '0.2s' }}>
        <span className="text-2xl">✨</span>
      </div>
      <div className="absolute bottom-40 left-10 w-14 h-14 bg-gradient-to-br from-green-400 to-cyan-400 rounded-full flex items-center justify-center shadow-lg animate-float" style={{ animationDelay: '0.8s' }}>
        <span className="text-xl">🚀</span>
      </div>
    </section>
  );
}
