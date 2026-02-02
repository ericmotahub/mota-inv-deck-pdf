
import React from 'react';
import { Briefcase, Users, Film } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';

export const Slide6 = () => (
  <SlideWrapper centered>
    <Headline>ONE ECOSYSTEM. THREE DISTINCT SOLUTIONS.</Headline>
    <p className="text-xl text-gray-500 mb-16 max-w-4xl mx-auto">Mota is designed to serve each part of the VFX industry while strengthening the whole.</p>
    <div className="flex justify-center items-center gap-24 relative">
       <div className="text-center space-y-4">
          <div className="w-24 h-24 rounded-full border-4 border-mota-pink mx-auto flex items-center justify-center"><Briefcase className="text-mota-pink" size={32} /></div>
          <p className="text-sm font-black uppercase text-white/60">Creative Partners gain visibility.</p>
       </div>
       <div className="text-center space-y-4">
          <div className="w-24 h-24 rounded-full border-4 border-emerald-500 mx-auto flex items-center justify-center"><Users className="text-emerald-500" size={32} /></div>
          <p className="text-sm font-black uppercase text-white/60">Crew gain identity.</p>
       </div>
       <div className="text-center space-y-4">
          <div className="w-24 h-24 rounded-full border-4 border-blue-500 mx-auto flex items-center justify-center"><Film className="text-blue-500" size={32} /></div>
          <p className="text-sm font-black uppercase text-white/60">Filmmakers gain clarity.</p>
       </div>
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[2px] bg-white/5 -z-10"></div>
    </div>
  </SlideWrapper>
);
