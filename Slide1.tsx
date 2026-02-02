
import React from 'react';
import { MotaLogo } from './SlideComponents';

export const Slide1 = () => (
  <div className="w-full h-full flex items-center justify-center bg-[#0f1115] relative overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
    
    <div className="z-10 w-[700px] max-w-[80%]">
      <MotaLogo animated={true} />
    </div>
    
    {/* Subtle ambient light effect */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-mota-pink/5 blur-[120px] rounded-full -z-10" />
  </div>
);
