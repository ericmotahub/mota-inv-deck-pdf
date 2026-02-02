
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Slide1 } from './Slide1';
import { Slide2 } from './Slide2';
import { Slide3 } from './Slide3';
import { Slide4 } from './Slide4';
// Slide 5 merged into Slide 4
import { Slide6 } from './Slide6';
import { Slide7 } from './Slide7';
import { Slide8 } from './Slide8';
import { Slide9 } from './Slide9';
// Slide 10 removed as it's now part of the repurposed Slide 9
import { Slide11 } from './Slide11';
// Slide 12 removed as requested (this was the 10th slide in the current sequence)
import { Slide13 } from './Slide13';
import { Slide14 } from './Slide14';
import { Slide15 } from './Slide15';
import { Slide16 } from './Slide16';
import { Slide17 } from './Slide17';
import { Slide18 } from './Slide18';
import { Slide19 } from './Slide19';
import { Slide20 } from './Slide20';
import { Slide21 } from './Slide21';
import { Slide22 } from './Slide22';
import { Slide23 } from './Slide23';
import { MotaLogo } from './SlideComponents';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slideComponents = useMemo(() => [
    Slide1, Slide2, Slide3, Slide4, 
    Slide6, Slide7, Slide8, Slide9, 
    Slide11, Slide13, Slide14, Slide15, 
    Slide16, Slide17, Slide18, Slide19, Slide20, 
    Slide21, Slide22, Slide23
  ], []);

  const totalSlides = slideComponents.length;

  const nextSlide = useCallback(() => setCurrentSlide(p => (p + 1) % totalSlides), [totalSlides]);
  const prevSlide = useCallback(() => setCurrentSlide(p => (p - 1 + totalSlides) % totalSlides), [totalSlides]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextSlide, prevSlide]);

  return (
    <div 
      className="relative h-screen w-screen overflow-hidden bg-[#0f1115] text-white font-['Inter'] cursor-pointer"
      onClick={nextSlide}
    >
      
      {/* Slides Container */}
      <div className="relative w-full h-full overflow-hidden">
        {slideComponents.map((Slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              currentSlide === index 
                ? 'opacity-100 translate-x-0 pointer-events-auto' 
                : currentSlide > index 
                  ? 'opacity-0 -translate-x-full pointer-events-none' 
                  : 'opacity-0 translate-x-full pointer-events-none'
            }`}
          >
            <Slide />
          </div>
        ))}
      </div>

      {/* Persistent Navigation Status (Left Side Only) */}
      <div className="absolute bottom-8 left-0 w-full flex justify-between items-center px-12 z-50 pointer-events-none">
        <div className="flex items-center gap-6 opacity-40">
           <div className="flex flex-col">
              <span className="text-white text-5xl font-black font-oswald leading-none" style={{ fontFamily: 'Oswald' }}>{String(currentSlide + 1).padStart(2, '0')}</span>
              <span className="text-white text-[8px] font-black uppercase tracking-[0.4em] mt-1">Slide Index</span>
           </div>
           <div className="h-10 w-px bg-white/20"></div>
           <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">{String(totalSlides).padStart(2, '0')} Slides Total</span>
        </div>
        
        {/* Right side controls removed as requested for click-to-progress interaction */}
        <div className="hidden"></div>
      </div>

      {/* Global Brand Mark */}
      <div className="absolute top-10 left-12 opacity-40 pointer-events-none w-40">
        <MotaLogo showShutter={false} />
      </div>

      {/* Visual Cue for interaction removed as requested */}
    </div>
  );
}
