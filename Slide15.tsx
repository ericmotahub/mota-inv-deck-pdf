
import React from 'react';
import { CheckCircle2, Circle, ArrowRight, Zap, Target, Layers, Globe } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';

// Using React.FC to allow standard React props like 'key' when mapping over milestones
const Milestone: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center gap-3 mb-3 last:mb-0">
    <div className="w-1 h-1 rounded-full bg-mota-pink" />
    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-tight">{text}</span>
  </div>
);

const RoadmapNode = ({ 
  phase, 
  title, 
  status, 
  milestones, 
  icon: Icon,
  isActive = false,
  isFuture = false
}: any) => (
  <div className={`relative flex flex-col group transition-all duration-500 ${isActive ? 'scale-105' : 'scale-100'}`}>
    {/* Connector Line */}
    {!isFuture && (
      <div className="absolute top-12 left-full w-full h-[2px] -translate-y-1/2 bg-gradient-to-r from-mota-pink to-white/5 -z-10 hidden lg:block" />
    )}
    
    {/* Status Header */}
    <div className="flex items-center gap-3 mb-6">
      <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${isActive ? 'bg-mota-pink text-black' : 'bg-white/5 text-gray-500 border border-white/10'}`}>
        {phase}
      </div>
      {isActive && (
        <div className="flex items-center gap-1.5 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
          <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[7px] font-black text-emerald-500 uppercase tracking-widest">Active</span>
        </div>
      )}
    </div>

    {/* Main Card */}
    <div className={`
      relative p-8 rounded-[2.5rem] border transition-all duration-500 h-[380px] flex flex-col
      ${isActive ? 'bg-white/[0.03] border-mota-pink/40 shadow-[0_30px_60px_rgba(255,139,139,0.05)]' : 'bg-white/[0.01] border-white/5 hover:border-white/10'}
    `}>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${isActive ? 'bg-mota-pink/10 text-mota-pink' : 'bg-white/5 text-gray-600'}`}>
        <Icon size={28} strokeWidth={1.5} />
      </div>

      <div className="mb-8 flex-1">
        <h3 className={`text-2xl font-oswald font-bold uppercase tracking-tight mb-3 ${isActive ? 'text-white' : 'text-gray-500'}`}>
          {title}
        </h3>
        <div className="h-px w-8 bg-white/10 mb-6" />
        
        <div className="space-y-1">
          {milestones.map((m: string, i: number) => (
            <Milestone key={i} text={m} />
          ))}
        </div>
      </div>

      <div className={`text-[9px] font-black uppercase tracking-[0.3em] ${isActive ? 'text-mota-pink' : 'text-gray-700'}`}>
        {isActive ? 'Execution Layer' : status}
      </div>
    </div>
  </div>
);

export const Slide15 = () => {
  return (
    <SlideWrapper className="bg-[#0f1115] p-24 overflow-hidden flex flex-col justify-center">
      <div className="max-w-7xl w-full mx-auto relative">
        {/* Decorative Background Text */}
        <div className="absolute -top-12 -right-12 text-[180px] font-oswald font-black text-white/[0.01] leading-none pointer-events-none select-none uppercase italic">
          Future
        </div>

        {/* Header Area */}
        <div className="mb-20 text-left flex justify-between items-end">
          <div className="space-y-4">
            <h4 className="text-mota-pink font-black uppercase tracking-[0.4em] text-xs">Strategic Roadmap</h4>
            <Headline className="mb-0">THE EVOLUTIONARY PATH</Headline>
            <p className="text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
              From manual high-touch services to an automated, global industry operating system.
            </p>
          </div>
          
          <div className="flex items-center gap-12 pb-4">
             <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Current Progress</span>
                <div className="h-1.5 w-48 bg-white/5 rounded-full overflow-hidden">
                   <div className="h-full bg-mota-pink shadow-[0_0_15px_rgba(255,139,139,0.5)]" style={{ width: '25%' }} />
                </div>
             </div>
          </div>
        </div>

        {/* Roadmap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <RoadmapNode 
            phase="Phase 01"
            title="FOUNDATION"
            status="NOW"
            isActive={true}
            icon={Zap}
            milestones={[
              "High-Touch Service Layer",
              "Partner Network Growth",
              "Direct Recruitment Ops",
              "Manual Vendor Portals"
            ]}
          />
          <RoadmapNode 
            phase="Phase 02"
            title="DISCOVERY"
            status="Q4 2025"
            icon={Target}
            milestones={[
              "Studio Directories Live",
              "Verified Artist IDs",
              "Availability Signaling",
              "Market Heat Analytics"
            ]}
          />
          <RoadmapNode 
            phase="Phase 03"
            title="INTEGRATION"
            status="Q2 2026"
            icon={Layers}
            milestones={[
              "Marketplace Matching",
              "Unified Production Slates",
              "Financial Ledgers",
              "Automated Bidding"
            ]}
          />
          <RoadmapNode 
            phase="Phase 04+"
            title="SYSTEM"
            status="2027 & Beyond"
            isFuture={true}
            icon={Globe}
            milestones={[
              "B2B Operating System",
              "External API Ecosystem",
              "Predictive Modeling",
              "Universal Standard"
            ]}
          />
        </div>

        {/* Footer Meta */}
        <div className="mt-20 pt-8 border-t border-white/5 flex justify-between items-center opacity-40">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                 <CheckCircle2 size={16} className="text-white/40" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white">Projected Revenue Milestones Attached</span>
           </div>
           <div className="text-[9px] font-black uppercase tracking-[0.6em] text-white/20">
             Mota Strategy Blueprint v4.2 // Internal Use Only
           </div>
        </div>
      </div>
    </SlideWrapper>
  );
};
