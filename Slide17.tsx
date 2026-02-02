
import React from 'react';
import { SlideWrapper, Headline } from './SlideComponents';

export const Slide17 = () => (
  <SlideWrapper>
    <Headline>CURRENT REVENUE AND MOMENTUM</Headline>
    <div className="grid grid-cols-12 gap-16 items-center">
       <div className="col-span-7 space-y-8 text-xl text-gray-400">
          <p>Mota is generating revenue today through Phase 1 services.</p>
          <div className="space-y-4">
             <div className="text-white font-bold">Creative Partner Revenue</div>
             <p>5,000 dollars per month per partner. Initial cohort in place and growing.</p>
          </div>
          <div className="space-y-4">
             <div className="text-white font-bold">Hands-On Recruitment Services</div>
             <p>Approximately 30,000 dollars per month total.</p>
          </div>
          <p className="italic">"This validates real demand before platform monetization begins."</p>
       </div>
       <div className="col-span-5 space-y-6">
          <div className="p-12 bg-white/5 rounded-3xl border-l-8 border-mota-pink">
             <div className="text-sm font-black text-gray-500 uppercase mb-2">Annualized Run Rate</div>
             <div className="text-6xl font-oswald font-black text-white">$420k</div>
          </div>
       </div>
    </div>
  </SlideWrapper>
);
