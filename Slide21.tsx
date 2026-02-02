
import React from 'react';
import { Globe } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';

export const Slide21 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-2 gap-24 items-center">
      <div className="space-y-8">
        <Headline>STRATEGIC PARTNERSHIP</Headline>
        <div className="space-y-2">
           <h3 className="text-4xl font-oswald font-bold text-white">JOSEPH BELL</h3>
           <p className="text-mota-pink font-black uppercase tracking-widest">The VFX World Atlas</p>
        </div>
        <p className="text-xl text-gray-400">A foundational dataset and platform accelerating Mota’s industry intelligence and global insight.</p>
      </div>
      <div className="aspect-square bg-white/5 rounded-[4rem] flex items-center justify-center p-24 border border-white/10">
         <Globe size={160} className="text-mota-pink opacity-20" />
         <div className="absolute font-oswald font-black uppercase italic text-3xl tracking-widest">VFX WORLD ATLAS</div>
      </div>
    </div>
  </SlideWrapper>
);
