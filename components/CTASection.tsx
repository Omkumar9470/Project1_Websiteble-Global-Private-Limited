'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="relative py-20 sm:py-32 bg-gradient-to-br from-white via-pink-50 to-purple-50 overflow-hidden">
      {/* Animated Decorative Shapes */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-purple-400/40 via-pink-400/30 to-transparent rounded-full blur-3xl animate-float" />
      <div className="absolute -bottom-20 right-20 w-96 h-96 bg-gradient-to-tl from-cyan-400/30 to-blue-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gradient-to-l from-yellow-300/25 to-transparent rounded-full blur-3xl animate-pulse-glow" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* First CTA Block */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-20 sm:mb-32">
          {/* Left Content */}
          <div className="animate-slide-in-up">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-6 leading-tight">
              Tomorrow should be better than <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">today</span>
            </h2>
            
            <p className="text-base sm:text-lg text-gray-700 mb-8 leading-relaxed font-medium">
              We are a team of strategists, designers, communicators, researchers. Together, we believe that <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">progress only happens</span> when you refuse to play things safe.
            </p>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 group"
            >
              Read more
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right Image */}
          <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <Image
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop"
              alt="Team meeting"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
            
            {/* Decorative Shape Overlay */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-gradient-to-br from-secondary/40 to-transparent rounded-full blur-2xl" />
          </div>
        </div>

        {/* Second CTA Block */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Image */}
          <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden order-2 lg:order-1 animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <Image
              src="https://images.unsplash.com/photo-1522071820081-940c67b0eda0?w=600&h=600&fit=crop"
              alt="Team collaboration"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
            
            {/* Decorative Shape Overlay */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-primary/40 to-transparent rounded-full blur-2xl" />
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-6 leading-tight">
              See how we can help you <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-600">progress</span>
            </h2>
            
            <p className="text-base sm:text-lg text-gray-700 mb-8 leading-relaxed font-medium">
              We add a layer of <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">fearless insights and action</span> that allows change makers to accelerate their progress in areas such as brand, design, digital, comms and social research.
            </p>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 group"
            >
              Read more
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
