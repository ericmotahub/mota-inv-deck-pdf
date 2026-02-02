
import React from 'react';
import { Briefcase, Users, Film, ArrowRight } from 'lucide-react';
import { SlideWrapper, Headline, MotaLogo } from './SlideComponents';

export const Slide5 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-2 gap-16 items-center">
      <div className="space-y-12">
        <Headline>MOTA IS ACTIVE IN MARKET TODAY</Headline>
        <p className="text-xl text-gray-400 leading-relaxed">
          Mota is operating as a Phase 1 business, delivering immediate value through a hands-on service layer while building the foundation for a scalable platform.
        </p>
        <div className="space-y-4">
          <h4 className="text-mota-pink font-bold uppercase tracking-widest text-sm">What is live today</h4>
          <ul className="space-y-2 text-white/80 font-medium">
            <li className="flex items-center gap-2"><ArrowRight size={14} /> Creative Partner network and business development</li>
            <li className="flex items-center gap-2"><ArrowRight size={14} /> Hands-on recruitment and hiring support</li>
            <li className="flex items-center gap-2"><ArrowRight size={14} /> Filmmaker-to-creative partner relationship and trust</li>
          </ul>
        </div>
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 italic text-gray-500">
          "The industry is willing to pay today for clarity, access, and execution, without waiting for a fully automated platform."
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-12 relative">
         <div className="w-48 h-48 bg-mota-pink/10 rounded-full flex items-center justify-center p-8 animate-pulse border border-mota-pink/20">
            <MotaLogo showShutter={true} animated={true} className="w-full" />
         </div>
         <div className="grid grid-cols-3 gap-8 w-full text-center">
            <div className="flex flex-col items-center gap-2"><div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center"><Briefcase /></div><span className="text-[10px] font-black uppercase">Partners</span></div>
            <div className="flex flex-col items-center gap-2"><div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center"><Users /></div><span className="text-[10px] font-black uppercase">Crew</span></div>
            <div className="flex flex-col items-center gap-2"><div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center"><Film /></div><span className="text-[10px] font-black uppercase">Filmmakers</span></div>
         </div>
      </div>
    </div>
  </SlideWrapper>
);
