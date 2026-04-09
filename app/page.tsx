import Header from '@/components/Header';
import Hero from '@/components/Hero';
import WhatWeOffer from '@/components/WhatWeOffer';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <WhatWeOffer />
      <Testimonials />
      <CTASection />
      <Newsletter />
      <Footer />
    </main>
  )
}
