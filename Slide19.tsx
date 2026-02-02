
import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';

export const Slide19 = () => (
  <SlideWrapper centered>
    <Headline className="text-mota-pink">THE RAISE</Headline>
    <div className="text-8xl font-oswald font-black text-white italic tracking-tighter mb-4">$2,000,000</div>
    <div className="text-xl font-black uppercase tracking-[0.5em] text-gray-500 mb-16">For 30% Equity</div>
    
    <div className="grid grid-cols-12 gap-16 w-full max-w-6xl text-left">
       <div className="col-span-4 flex flex-col items-center gap-4 p-8 bg-white/5 rounded-3xl text-center">
          <div className="text-4xl font-oswald font-bold text-white">$6.7M</div>
          <div className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Post-Money Valuation</div>
       </div>
       <div className="col-span-8 grid grid-cols-2 gap-8">
          {[
            'Revenue is already active',
            'Path to 1.5M+ Annual ARR',
            'Service model reduces risk',
            'Founders are market-embedded',
          ].map((bullet, i) => (
            <div key={i} className="flex items-center gap-4 text-sm font-bold text-white/80 uppercase tracking-wide">
               <ShieldCheck className="text-mota-pink shrink-0" size={16} /> {bullet}
            </div>
          ))}
       </div>
    </div>
  </SlideWrapper>
);
