'use client';

import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface Offering {
  title: string;
  description: string;
  mainTitle: string;
  icon?: string;
}

export default function WhatWeOffer() {
  const offerings: Offering[] = [
    {
      title: 'Collaborative & partnership',
      description: 'Office of multiple interest content',
      mainTitle: 'Collaborative & partnership',
    },
    {
      title: 'We talk about our weight',
      description: 'The hanger US Air force digital experimental',
      mainTitle: 'We talk about our weight',
    },
    {
      title: 'Piloting digital confidence',
      description: 'Delta faucet content, social, digital',
      mainTitle: 'Piloting digital confidence',
    },
  ];

  return (
    <section className="relative py-20 sm:py-32 bg-gradient-to-br from-white via-purple-50 to-blue-50 overflow-hidden">
      {/* Animated Decorative Elements */}
      <div className="absolute top-10 right-20 w-96 h-96 bg-gradient-to-br from-purple-300/40 via-pink-300/20 to-transparent rounded-full blur-3xl animate-float" />
      <div className="absolute -bottom-20 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-300/30 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-10 w-64 h-64 bg-gradient-to-l from-yellow-300/20 to-transparent rounded-full blur-3xl animate-pulse-glow" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with Highlight */}
        <div className="max-w-3xl mb-16 sm:mb-20 animate-slide-in-up">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground mb-6 leading-tight">
            What we <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600">can</span>
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full blur-xl opacity-40 -z-10 animate-pulse"></div>
            </span> offer you!
          </h2>
          <p className="text-lg text-gray-600 font-medium max-w-2xl">Unlock your potential with our innovative solutions designed for modern success</p>
        </div>

        {/* Offerings Grid */}
        <div className="space-y-6 lg:space-y-8">
          {offerings.map((offering, index) => (
            <div
              key={index}
              className="group animate-slide-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8 p-8 sm:p-10 rounded-2xl bg-white/70 backdrop-blur-sm hover:bg-white/90 transition-all duration-300 border border-white/50 hover:border-white/80 shadow-sm hover:shadow-2xl hover:shadow-purple-400/20">
                {/* Left Content */}
                <div className="flex-1">
                  <div className="inline-block mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full">
                      {offering.description}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl text-gray-700 font-semibold">
                    {offering.title}
                  </h3>
                </div>

                {/* Main Title & Icon */}
                <div className="flex-1 flex items-center justify-between gap-6">
                  <h4 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r hidden sm:block" style={{
                    backgroundImage: index === 0 ? 'linear-gradient(135deg, #ff6b6b, #ffa726)' : index === 1 ? 'linear-gradient(135deg, #4099ff, #73b2ff)' : 'linear-gradient(135deg, #ff8c42, #ff6b9d)'
                  }}>
                    {offering.mainTitle}
                  </h4>
                  
                  {/* Animated Decorative Icon */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {index === 0 && (
                      <>
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 animate-pulse-glow shadow-lg" />
                        <div className="absolute inset-2 rounded-full bg-white opacity-20"></div>
                      </>
                    )}
                    {index === 1 && (
                      <>
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 via-blue-400 to-purple-500 animate-pulse-glow shadow-lg" />
                        <div className="absolute inset-2 rounded-full bg-white opacity-20"></div>
                      </>
                    )}
                    {index === 2 && (
                      <>
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-400 via-red-400 to-orange-500 animate-pulse-glow shadow-lg" />
                        <div className="absolute inset-2 rounded-full bg-white opacity-20"></div>
                      </>
                    )}
                  </div>
                </div>

                {/* Arrow */}
                <ArrowRight className="w-8 h-8 text-purple-600 group-hover:text-pink-600 transition-all duration-300 transform group-hover:translate-x-2 flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Decorative Image */}
        <div className="mt-20 relative h-72 sm:h-96 rounded-3xl overflow-hidden animate-scale-in shadow-2xl group" style={{ animationDelay: '0.45s' }}>
          <Image
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop"
            alt="Team collaboration"
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-end justify-start p-8 sm:p-12">
            <div className="text-white">
              <h3 className="text-2xl sm:text-3xl font-black mb-2">Shape Your Future</h3>
              <p className="text-white/90 max-w-md">Join our team of innovators and transform your vision into reality</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
