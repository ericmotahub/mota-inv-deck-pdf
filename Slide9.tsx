
import React from 'react';
import { SlideWrapper, Headline } from './SlideComponents';
import { MobileEcosystemView } from './MobileEcosystemView';

export const Slide9 = () => (
  <SlideWrapper className="p-0 bg-black overflow-hidden">
    <div className="w-full h-full flex flex-col">
      {/* Narrative Header */}
      <div className="p-16 md:px-24 md:pt-24 md:pb-12 text-center">
        <h4 className="text-emerald-500 font-black uppercase tracking-[0.4em] text-xs mb-4">Ecosystem Mobility</h4>
        <Headline className="mb-4">THE UNIFIED <span className="text-emerald-500">ARTIST</span> EXPERIENCE</Headline>
        <p className="text-xl text-gray-500 max-w-3xl mx-auto">
          The Artist command center lives where the crew lives. Real-time availability signaling, marketplace matching, and verified ledgers in the palm of their hand.
        </p>
      </div>

      {/* Interactive Mobile View */}
      <div className="flex-1 min-h-0 relative flex items-center justify-center scale-90 -translate-y-12">
        <MobileEcosystemView />
        
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-emerald-500/5 blur-[150px] -z-10 rounded-full" />
      </div>

      {/* Floating labels for depth */}
      <div className="absolute bottom-12 right-12 text-[9px] font-black uppercase tracking-[0.6em] text-white/10">
        Mobile Interface Deployment v1.2
      </div>
    </div>
  </SlideWrapper>
);
