
import React from 'react';
import { Briefcase, Users, Film } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';

export const Slide3 = () => (
  <SlideWrapper centered>
    <div className="max-w-7xl w-full">
      <div className="mb-20">
        <Headline className="text-white">THE PROBLEM</Headline>
        <p className="text-2xl text-gray-400 max-w-3xl mx-auto">
          A lack of transparency, access, and streamlined processes prevents the industry from operating efficiently.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 text-left">
        {/* Creative Partners */}
        <div className="group relative bg-white/5 border border-white/10 rounded-[2.5rem] p-10 overflow-hidden transition-all duration-500 hover:border-mota-pink/30 hover:bg-white/[0.07]">
          <Briefcase className="absolute -right-8 -top-8 w-48 h-48 text-mota-pink/5 group-hover:text-mota-pink/10 transition-colors duration-500" />
          <div className="relative z-10">
            <div className="w-14 h-14 bg-mota-pink/10 rounded-2xl flex items-center justify-center mb-8">
              <Briefcase className="text-mota-pink" size={28} />
            </div>
            <div className="text-sm font-black text-mota-pink uppercase tracking-[0.3em] mb-4">01</div>
            <h3 className="text-3xl font-oswald font-bold uppercase text-white mb-6 leading-tight">CREATIVE<br />PARTNERS</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Struggle to consistently access the right opportunities and position themselves correctly in a crowded market.
            </p>
          </div>
        </div>

        {/* Crew */}
        <div className="group relative bg-white/5 border border-white/10 rounded-[2.5rem] p-10 overflow-hidden transition-all duration-500 hover:border-emerald-500/30 hover:bg-white/[0.07]">
          <Users className="absolute -right-8 -top-8 w-48 h-48 text-emerald-500/5 group-hover:text-emerald-500/10 transition-colors duration-500" />
          <div className="relative z-10">
            <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-8">
              <Users className="text-emerald-500" size={28} />
            </div>
            <div className="text-sm font-black text-emerald-500 uppercase tracking-[0.3em] mb-4">02</div>
            <h3 className="text-3xl font-oswald font-bold uppercase text-white mb-6 leading-tight">VFX<br />CREW</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Face extreme instability and limited visibility into long-term career paths and verified professional identity.
            </p>
          </div>
        </div>

        {/* Filmmakers */}
        <div className="group relative bg-white/5 border border-white/10 rounded-[2.5rem] p-10 overflow-hidden transition-all duration-500 hover:border-blue-500/30 hover:bg-white/[0.07]">
          <Film className="absolute -right-8 -top-8 w-48 h-48 text-blue-500/5 group-hover:text-blue-500/10 transition-colors duration-500" />
          <div className="relative z-10">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8">
              <Film className="text-blue-500" size={28} />
            </div>
            <div className="text-sm font-black text-blue-500 uppercase tracking-[0.3em] mb-4">03</div>
            <h3 className="text-3xl font-oswald font-bold uppercase text-white mb-6 leading-tight">THE<br />FILMMAKERS</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Navigate fragmented vendor ecosystems with incomplete, outdated, or unreliable information regarding fit and capacity.
            </p>
          </div>
        </div>
      </div>
    </div>
  </SlideWrapper>
);
