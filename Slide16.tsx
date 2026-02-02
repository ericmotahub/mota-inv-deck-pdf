
import React from 'react';
import { Zap } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';

export const Slide16 = () => (
  <SlideWrapper>
    <Headline>REVENUE MODEL</Headline>
    <div className="grid grid-cols-2 gap-16 mt-12">
       <div className="space-y-8">
          <div className="flex items-center gap-4">
             <div className="px-4 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase text-white tracking-widest">Current</div>
          </div>
          <div className="space-y-6">
             <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                <h4 className="text-white font-oswald font-bold text-2xl uppercase mb-2">Creative Partners</h4>
                <p className="text-gray-500 text-sm mb-4">Subscription-style representation</p>
                <div className="text-3xl font-oswald font-bold text-mota-pink">$5,000 / mo</div>
             </div>
             <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                <h4 className="text-white font-oswald font-bold text-2xl uppercase mb-2">Recruitment Services</h4>
                <p className="text-gray-500 text-sm mb-4">Hands-on staffing support</p>
                <div className="text-3xl font-oswald font-bold text-mota-pink">$30,000 / mo total</div>
             </div>
          </div>
       </div>
       <div className="space-y-8">
          <div className="flex items-center gap-4">
             <div className="px-4 py-1 bg-mota-pink/20 rounded-full text-[10px] font-black uppercase text-mota-pink tracking-widest">Future Platform (Post July 2026)</div>
          </div>
          <div className="space-y-4 text-xl text-white/80">
             <div className="flex items-center gap-4"><Zap size={20} className="text-mota-pink" /> Recruitment placement fees</div>
             <div className="flex items-center gap-4"><Zap size={20} className="text-mota-pink" /> Industry insight Partner tools</div>
             <div className="flex items-center gap-4"><Zap size={20} className="text-mota-pink" /> Workflow & operational subscriptions</div>
          </div>
       </div>
    </div>
  </SlideWrapper>
);
