'use client'

import Products from '@/components/Products'
import Newsletter from '@/components/Newsletter'

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section
        className="relative py-40 px-6 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1800&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-navy/60" />
        <h1 className="relative z-10 text-7xl md:text-8xl font-bold text-cream text-center tracking-widest drop-shadow-lg">
          LUXE HAIR
        </h1>
      </section>

      {/* 2. Features */}
      <section className="bg-cream py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center text-center gap-3">
            <svg className="w-8 h-8 text-bronze" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <h3 className="text-navy font-bold text-lg tracking-wide">100% Natural</h3>
            <p className="text-navy/60 text-sm leading-relaxed">
              Every ingredient is plant-derived and free from sulfates, parabens, and synthetic fillers.
            </p>
          </div>

          <div className="flex flex-col items-center text-center gap-3">
            <svg className="w-8 h-8 text-bronze" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <h3 className="text-navy font-bold text-lg tracking-wide">Proven Results</h3>
            <p className="text-navy/60 text-sm leading-relaxed">
              Clinically tested formulas developed with trichologists and validated by thousands of customers.
            </p>
          </div>

          <div className="flex flex-col items-center text-center gap-3">
            <svg className="w-8 h-8 text-bronze" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <h3 className="text-navy font-bold text-lg tracking-wide">Premium Quality</h3>
            <p className="text-navy/60 text-sm leading-relaxed">
              Sourced from the world's finest botanicals and crafted to the highest standards of luxury care.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Products */}
      <section className="bg-cream">
        <Products />
      </section>

      {/* 4. Newsletter */}
      <section className="bg-navy">
        <Newsletter />
      </section>

      {/* 5. Trust */}
      <section className="bg-cream py-16 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-navy text-3xl font-bold mb-1">4.9 / 5</p>
            <p className="text-navy/50 text-sm tracking-wide uppercase">Average Rating</p>
          </div>
          <div>
            <p className="text-navy text-3xl font-bold mb-1">12,000+</p>
            <p className="text-navy/50 text-sm tracking-wide uppercase">Verified Reviews</p>
          </div>
          <div>
            <p className="text-navy text-3xl font-bold mb-1">Free Shipping</p>
            <p className="text-navy/50 text-sm tracking-wide uppercase">On Orders Over $75</p>
          </div>
        </div>
      </section>
    </>
  )
}
