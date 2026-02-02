
import React from 'react';
import { TrendingUp } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';

export const Slide18 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-12 gap-16 items-center">
       <div className="col-span-6 space-y-8">
          <Headline>YEAR ONE OUTLOOK</Headline>
          <p className="text-xl text-gray-500">Growth is driven by expanding the Creative Partner base while maintaining hands-on service quality.</p>
          <div className="space-y-4 text-gray-400">
             <div className="flex justify-between border-b border-white/5 pb-2"><span>Target Creative Partners</span><span className="text-white font-bold">20 - 25</span></div>
             <div className="flex justify-between border-b border-white/5 pb-2"><span>Subscription Revenue</span><span className="text-white font-bold">800k - 1M</span></div>
             <div className="flex justify-between border-b border-white/5 pb-2"><span>Recruitment Services</span><span className="text-white font-bold">360k</span></div>
             <div className="flex justify-between border-b border-white/5 pb-2"><span>Platform Beta (2026)</span><span className="text-white font-bold">150k</span></div>
          </div>
       </div>
       <div className="col-span-6 p-12 bg-mota-pink rounded-[4rem] text-black">
          <h4 className="text-sm font-black uppercase mb-4">Total Projected Year One</h4>
          <div className="text-8xl font-oswald font-black italic tracking-tighter">$1M - $1.5M</div>
          <div className="mt-8 pt-8 border-t border-black/10 flex items-center gap-4">
             <TrendingUp size={32} />
             <span className="font-bold uppercase text-xs tracking-widest">Validated Growth Path</span>
          </div>
       </div>
    </div>
  </SlideWrapper>
);
