
import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';
import { PersonnelPulseDashboardView } from './PersonnelPulseDashboardView';

const BrowserFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative w-full aspect-[16/10] bg-[#1a1c23] rounded-t-[2.5rem] border-[12px] border-[#1a1c23] shadow-[0_100px_150px_rgba(0,0,0,0.9),0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col">
    {/* Browser Bar */}
    <div className="h-10 bg-[#2a2d36] flex items-center px-6 gap-3 shrink-0">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
      </div>
      <div className="mx-auto bg-black/20 px-10 py-1 rounded-full text-[8px] font-black text-white/10 uppercase tracking-[0.4em]">
        mota.io/artist/command-center
      </div>
      <div className="w-12" /> {/* Spacer */}
    </div>
    {/* Browser Content */}
    <div className="flex-1 bg-[#0a0c10] overflow-hidden">
      {children}
    </div>
  </div>
);

export const Slide8 = () => (
  <SlideWrapper className="p-0 overflow-hidden bg-[#0f1115]">
    <div className="grid grid-cols-12 w-full h-full relative">
      {/* Content Column */}
      <div className="col-span-4 p-16 md:p-24 flex flex-col justify-center space-y-8 bg-[#0f1115] relative z-20 border-r border-white/5">
        <div className="space-y-4">
          <h4 className="text-emerald-500 font-black uppercase tracking-[0.4em] text-xs">Solution Section</h4>
          <Headline className="mb-0">FOR THE VFX<br />CREW</Headline>
          <p className="text-lg text-gray-500 max-sm leading-relaxed">
            Mota empowers artists with tools to grow their careers:
          </p>
        </div>
        
        <ul className="space-y-4 text-sm md:text-[14px] text-white/70">
          <li className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="text-emerald-500" size={12} />
            </div>
            <span>Comprehensive profile building, portfolio management, and job matching features.</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="text-emerald-500" size={12} />
            </div>
            <span>Financial tools for earnings tracking and guaranteed on-time payments.</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="text-emerald-500" size={12} />
            </div>
            <span>Networking and collaboration through an industry-specific social platform.</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="text-emerald-500" size={12} />
            </div>
            <span>Mota Academy for skills development, workshops, and mentorships.</span>
          </li>
        </ul>
      </div>

      {/* Mockup Column */}
      <div className="col-span-8 bg-[#0f1115] relative flex items-center justify-center overflow-visible">
        <div className="w-[92%] max-w-6xl transform translate-x-4 hover:-translate-y-4 hover:scale-[1.03] transition-all duration-700 ease-out z-10">
          <BrowserFrame>
            <PersonnelPulseDashboardView />
          </BrowserFrame>
          <div className="absolute -bottom-10 left-[10%] right-[10%] h-8 bg-black/40 blur-2xl rounded-[100%] -z-10" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-emerald-500/5 blur-[200px] pointer-events-none" />
      </div>
    </div>
  </SlideWrapper>
);
