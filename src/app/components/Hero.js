import React from 'react';

export default function Hero() {
  return (
    <section className="bg-[#FAF6F0] py-16 px-6 md:py-24 border-b border-stone-200">
      <div className="max-w-6xl mx-auto text-center md:text-left md:flex md:items-center md:gap-12">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 block mb-3">
            Natural Fertility & Reproductive Health Clinic
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-stone-900 leading-tight mb-6">
            Acupuncture & Chinese Medicine Support
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed mb-8 max-w-lg">
            Providing holistic patient care and personalised treatment plans backed by over 35 years of clinical experience.
          </p>
          <button className="bg-[#C5A880] hover:bg-[#b0936b] text-white font-medium uppercase tracking-wider text-xs px-8 py-4 rounded-full transition shadow-sm">
            Book Appointment
          </button>
        </div>
        <div className="md:w-1/2 flex justify-center">
          {/* Circular Frame matching the clinic theme */}
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-white shadow-xl">
            <img 
              src="https://unsplash.com" 
              alt="Natural Fertility Treatment"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
