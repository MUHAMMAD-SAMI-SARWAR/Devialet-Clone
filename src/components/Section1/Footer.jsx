import React, { useState, useEffect } from 'react';

const Footer = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

const products = [
    { 
        id: 1, 
        name: "Phantom I", 
        tag: "108 dB", 
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2yhO2FWbIXeYdOP4mdBB4Nkp0PhbVMaH4ZUkkSim-QA&s=10" 
    },
    { 
        id: 2, 
        name: "Phantom II", 
        tag: "98 dB", 
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbdQXf4XI8xU-ckg_hNADO9O9nwu7nDzVapPi6jvjwXg&s" 
    },
    { 
        id: 3, 
        name: "Gemini", 
        tag: "True Wireless", 
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG01yQDlraBsG8uFVacjzJW53k6U_2wafNF9f1UPWmvA&s=10" 
    },
    { 
        id: 4, 
        name: "Expert Pro", 
        tag: "Amplifier", 
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTteQJQqK4IKu2hVaVcfNsOA8VdPingofKMMMlKJc6vYw&s=10" 
    },
    { 
        id: 5, 
        name: "Dione", 
        tag: "Soundbar", 
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH_4S73p0MC2L7ddQGH326EEANFnGLn73TiYawEhZ6-Q&s=10" 
    }
];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [products.length]);

  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  const nextSlide = () => setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));

  const prevProduct = products[(currentIndex - 1 + products.length) % products.length];
  const nextProduct = products[(currentIndex + 1) % products.length];
  const activeProduct = products[currentIndex];

  return (
    <footer className="w-full bg-[#FAFAFA] text-[#1A1A1A] relative overflow-hidden">
      
      {/* subtle wave texture, matching hero's silk background */}
      <div className="absolute inset-0 opacity-40 bg-gradient-to-br from-white via-[#F3F2EF] to-white pointer-events-none"></div>

      {/* ============ TOP: About strip, matches hero's serif identity ============ */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-12 pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-10 md:pb-12 text-center">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A876] font-medium mb-3">
          Since 2007
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[0.08em]">
          DEVIALET
        </h2>
        <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-500 tracking-wide">
          Sound in its purest state.
        </p>

        <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-16">
          <div className="text-center">
            <p className="text-lg sm:text-xl md:text-2xl font-serif">2007</p>
            <p className="text-[10px] tracking-widest text-gray-400 uppercase mt-1">Founded</p>
          </div>
          <div className="hidden sm:block w-px bg-gray-200"></div>
          <div className="text-center">
            <p className="text-lg sm:text-xl md:text-2xl font-serif">100+</p>
            <p className="text-[10px] tracking-widest text-gray-400 uppercase mt-1">Awards</p>
          </div>
          <div className="hidden sm:block w-px bg-gray-200"></div>
          <div className="text-center">
            <p className="text-lg sm:text-xl md:text-2xl font-serif">50+</p>
            <p className="text-[10px] tracking-widest text-gray-400 uppercase mt-1">Countries</p>
          </div>
        </div>
      </div>

      {/* ============ SIGNATURE: Collection carousel — matches your 5th screenshot ============ */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-12 pb-12 sm:pb-14 md:pb-16">
        
        <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8">
          
          {/* Left dimmed product + prev button */}
          <button 
            onClick={prevSlide}
            className="hidden md:flex flex-col items-center gap-2 md:gap-3 bg-gray-100/80 rounded-full py-6 md:py-8 px-3 md:px-6 lg:px-8 transition-all hover:bg-gray-200/80"
            aria-label="Previous product"
          >
            <span className="text-[10px] tracking-widest text-gray-400 uppercase">Prev</span>
            <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full overflow-hidden opacity-50">
              <img src={prevProduct.image} alt={prevProduct.name} className="w-full h-full object-cover" />
            </div>
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Center: active product */}
          <div className="flex flex-col items-center flex-1 max-w-[280px] sm:max-w-sm md:max-w-md">
            <div className="relative w-full aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">
              <img 
                src={activeProduct.image} 
                alt={activeProduct.name}
                className="w-full h-full object-cover transition-all duration-700"
              />
            </div>
            <h3 className="mt-3 sm:mt-4 md:mt-5 font-serif text-xl sm:text-2xl md:text-3xl">{activeProduct.name}</h3>
            <p className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#C9A876] mt-1">{activeProduct.tag}</p>
          </div>

          {/* Right dimmed product + next button */}
          <button 
            onClick={nextSlide}
            className="hidden md:flex flex-col items-center gap-2 md:gap-3 bg-gray-100/80 rounded-full py-6 md:py-8 px-3 md:px-6 lg:px-8 transition-all hover:bg-gray-200/80"
            aria-label="Next product"
          >
            <span className="text-[10px] tracking-widest text-gray-400 uppercase">Next</span>
            <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full overflow-hidden opacity-50">
              <img src={nextProduct.image} alt={nextProduct.name} className="w-full h-full object-cover" />
            </div>
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Mobile & Tablet prev/next (visible when side panels hidden) */}
        <div className="flex md:hidden justify-center gap-8 sm:gap-12 mt-6 sm:mt-8">
          <button 
            onClick={prevSlide} 
            className="flex items-center gap-2 text-xs tracking-widest text-gray-500 uppercase hover:text-[#1A1A1A] transition-colors"
            aria-label="Previous"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Prev
          </button>
          <button 
            onClick={nextSlide} 
            className="flex items-center gap-2 text-xs tracking-widest text-gray-500 uppercase hover:text-[#1A1A1A] transition-colors"
            aria-label="Next"
          >
            Next
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom row: title left, numbered index center-ish, matches screenshot 5 exactly */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 sm:gap-6">
          <h4 className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight text-center sm:text-left">
            DEVIALET<br className="hidden sm:block"/> COLLECTION
          </h4>

          <div className="flex flex-wrap items-center justify-center gap-1 text-xs sm:text-sm tracking-widest">
            {products.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setCurrentIndex(idx)}
                className={`px-1.5 sm:px-2 py-1 transition-all duration-300 ${
                  currentIndex === idx 
                    ? 'text-[#1A1A1A] font-medium scale-110' 
                    : 'text-gray-300 hover:text-gray-500'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
            <span className="w-8 sm:w-10 h-px bg-gray-300 mx-1 sm:mx-2 hidden sm:inline-block"></span>
          </div>
        </div>
      </div>

      {/* ============ BOTTOM BAR: copyright + socials, matches hero icon style ============ */}
      <div className="relative z-10 border-t border-gray-200 px-4 sm:px-6 md:px-12 py-4 sm:py-5 md:py-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs text-gray-400 tracking-wide">
        <span className="text-center sm:text-left">© 2026 Devialet. All rights reserved.</span>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 text-base text-gray-500">
          <a href="#" className="hover:text-[#C9A876] transition-colors duration-300 text-sm">
            Privacy
          </a>
          <span className="w-px h-4 bg-gray-300 hidden xs:block"></span>
          <a href="#" className="hover:text-[#C9A876] transition-colors duration-300 text-sm">
            Terms
          </a>
          <span className="w-px h-4 bg-gray-300 hidden xs:block"></span>
          <a href="#" className="hover:text-[#C9A876] transition-colors duration-300 text-sm">
            Instagram
          </a>
          <span className="w-px h-4 bg-gray-300 hidden xs:block"></span>
          <a href="#" className="hover:text-[#C9A876] transition-colors duration-300 text-sm">
            YouTube
          </a>
          <span className="w-px h-4 bg-gray-300 hidden xs:block"></span>
          <a href="#" className="hover:text-[#C9A876] transition-colors duration-300 text-sm">
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;