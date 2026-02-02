
import React from 'react';
import { SlideWrapper, Headline, SubHeadline } from './SlideComponents';

export const Slide13 = () => (
  <SlideWrapper centered>
    <Headline>THE MARKET OPPORTUNITY</Headline>
    <SubHeadline className="mb-24">The global VFX industry is projected to exceed 40 billion dollars by 2030.</SubHeadline>
    <div className="grid grid-cols-3 gap-16 w-full max-w-6xl">
       <div className="p-12 bg-white/5 rounded-3xl border border-white/10">
          <div className="text-6xl font-oswald font-black text-mota-pink mb-4">2,000+</div>
          <div className="text-sm font-black uppercase tracking-widest text-gray-500">Creative Partners Globally</div>
       </div>
       <div className="p-12 bg-white/5 rounded-3xl border border-white/10">
          <div className="text-6xl font-oswald font-black text-emerald-500 mb-4">100k+</div>
          <div className="text-sm font-black uppercase tracking-widest text-gray-500">VFX Crew Professional Base</div>
       </div>
       <div className="p-12 bg-white/5 rounded-3xl border border-white/10">
          <div className="text-6xl font-oswald font-black text-blue-500 mb-4">1000s</div>
          <div className="text-sm font-black uppercase tracking-widest text-gray-500">Active Production Entities</div>
       </div>
    </div>
    <p className="mt-16 text-gray-600 font-bold uppercase tracking-widest text-xs">Inefficiencies cost the industry millions annually</p>
  </SlideWrapper>
);
