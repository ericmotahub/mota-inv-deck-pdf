
import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';

export const Slide4 = () => (
  <SlideWrapper centered>
    <div className="max-w-7xl w-full">
      <Headline className="mb-16">
        THE INFLECTION POINT: MOTA IS THE <span className="text-mota-pink">SOLUTION</span> IN MOTION.
      </Headline>

      <div className="grid grid-cols-11 gap-4 items-center">
        {/* Left: The Drivers (Why Now) */}
        <div className="col-span-4 text-left space-y-8">
          <div className="space-y-2">
            <h4 className="text-mota-pink font-black uppercase tracking-[0.3em] text-xs">The Drivers</h4>
            <h3 className="text-3xl font-oswald font-bold text-white uppercase">Market Pressures</h3>
          </div>
          
          <div className="space-y-6">
            <div className="p-6 bg-white/5 border-l-4 border-mota-pink rounded-r-2xl">
              <div className="font-bold text-white uppercase text-sm mb-1">Filmmakers</div>
              <p className="text-gray-400 text-sm leading-relaxed">Extreme pressure to control budgets and mitigate production risk through transparency.</p>
            </div>
            
            <div className="p-6 bg-white/5 border-l-4 border-mota-pink rounded-r-2xl">
              <div className="font-bold text-white uppercase text-sm mb-1">Creative Partners</div>
              <p className="text-gray-400 text-sm leading-relaxed">Need smarter market positioning and clearer pipelines to survive Hollywood volatility.</p>
            </div>

            <div className="p-6 bg-white/5 border-l-4 border-mota-pink rounded-r-2xl">
              <div className="font-bold text-white uppercase text-sm mb-1">VFX Crew</div>
              <p className="text-gray-400 text-sm leading-relaxed">Demanding a centralized system for career continuity and verified professional identity.</p>
            </div>
          </div>
        </div>

        {/* Center: Simple Equals Symbol */}
        <div className="col-span-3 flex flex-col items-center justify-center relative px-8">
          {/* Subtle static background glow */}
          <div className="absolute inset-0 bg-mota-pink/5 blur-[100px] rounded-full" />
          
          <div className="relative flex flex-col items-center">
            {/* The = Symbol */}
            <div className="flex flex-col gap-4">
              <div className="w-24 h-4 bg-mota-pink rounded-full shadow-[0_0_20px_rgba(255,139,139,0.3)]" />
              <div className="w-24 h-4 bg-mota-pink rounded-full shadow-[0_0_20px_rgba(255,139,139,0.3)]" />
            </div>
            
            <div className="mt-16 flex flex-col items-center gap-3">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">The Bridge</span>
              <div className="h-px w-16 bg-white/10" />
            </div>
          </div>
        </div>

        {/* Right: The Momentum (What Now) */}
        <div className="col-span-4 text-left space-y-8">
          <div className="space-y-2">
            <h4 className="text-emerald-500 font-black uppercase tracking-[0.3em] text-xs">The Momentum</h4>
            <h3 className="text-3xl font-oswald font-bold text-white uppercase">Active Today</h3>
          </div>

          <div className="space-y-6">
            <div className="group p-8 bg-white/[0.03] border border-white/10 rounded-3xl hover:bg-white/[0.07] hover:border-emerald-500/30 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
                <Zap size={18} className="text-emerald-500" />
                <span className="font-black uppercase text-xs tracking-widest text-emerald-500">Phase 1 Live</span>
              </div>
              <p className="text-gray-300 font-medium leading-relaxed">Delivering immediate value through a high-trust service layer while platform architecture scales.</p>
            </div>

            <div className="space-y-4 px-4">
              <div className="flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center mt-1 shrink-0">
                  <ArrowRight size={12} className="text-emerald-500" />
                </div>
                <span className="text-gray-400 text-sm"><strong className="text-white uppercase tracking-tighter font-bold">Active Network:</strong> Partners are onboarded and engaging in business development.</span>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center mt-1 shrink-0">
                  <ArrowRight size={12} className="text-emerald-500" />
                </div>
                <span className="text-gray-400 text-sm"><strong className="text-white uppercase tracking-tighter font-bold">Live Ops:</strong> Direct recruitment and hiring support is generating revenue today.</span>
              </div>
            </div>

            <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-gray-300 text-[11px] font-black uppercase tracking-[0.2em] leading-relaxed">
              "We are solving the market's biggest pain points right now."
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideWrapper>
);
