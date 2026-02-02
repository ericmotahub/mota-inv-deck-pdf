
import React from 'react';
import { Lock, TrendingUp } from 'lucide-react';

const MATCH_BOARD_DATA = [
  { id: '1', title: 'Senior Nuke Artist', partner: 'Vertex VFX', studio: 'Netflix', match: 98 },
  { id: '2', title: 'Compositing Lead', partner: 'Nebula Studios', studio: 'Disney', match: 94 },
  { id: '3', title: 'FX TD (Water)', partner: 'Framestore', studio: 'Warner Bros', match: 89 },
  { id: '4', title: 'Lighting Lead', partner: 'ILM', studio: 'Disney', match: 85 },
  { id: '5', title: 'Pipeline TD', partner: 'Zoic', studio: 'Universal', match: 82 },
];

const MobileFrame: React.FC<{ children: React.ReactNode; title?: string; scale?: number; rotation?: number; className?: string }> = ({ children, title, scale = 1, rotation = 0, className = "" }) => (
  <div 
    className={`relative w-[260px] h-[540px] bg-[#0a0c10] rounded-[2.5rem] border-[7px] border-[#1a1c23] shadow-2xl overflow-hidden flex flex-col transition-all duration-700 pointer-events-auto ${className}`}
    style={{ transform: `scale(${scale}) rotate(${rotation}deg)` }}
  >
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#1a1c23] rounded-b-2xl z-50 shadow-inner" />
    <div className="flex-1 overflow-y-auto flex flex-col">
      {children}
    </div>
    {title && (
      <div className="absolute bottom-4 left-0 w-full text-center">
        <span className="text-[7px] font-black text-white/5 uppercase tracking-[0.4em]">{title}</span>
      </div>
    )}
  </div>
);

const TimelineContent: React.FC = () => {
  const weeks = Array.from({ length: 12 }).map((_, i) => ({
    label: `Week ${i + 1}`,
    status: i < 8 ? 'LOCKED' : (i === 9 ? 'SPECULATIVE' : 'AVAILABLE')
  }));

  return (
    <div className="p-6 pt-12 space-y-6 bg-[#0a0c10] h-full text-left">
      <header>
        <div className="text-[8px] font-black text-emerald-500 uppercase tracking-[0.4em] mb-1">Temporal Ops</div>
        <h3 className="text-2xl font-bold text-white uppercase tracking-tighter" style={{ fontFamily: 'Oswald' }}>Global Timeline</h3>
      </header>
      <div className="bg-[#FF8B8B] p-5 rounded-2xl text-black relative overflow-hidden shrink-0 shadow-lg">
        <Lock size={16} className="absolute top-4 right-4 opacity-20" />
        <h4 className="text-base font-black uppercase leading-tight">Project Alpha</h4>
      </div>
      <div className="grid grid-cols-2 gap-2 overflow-y-auto pr-1 flex-1">
        {weeks.map((wk, i) => (
          <div key={i} className={`p-4 rounded-xl border flex flex-col items-center justify-center transition-all min-h-[80px]
            ${wk.status === 'LOCKED' ? 'bg-[#FF8B8B]/10 border-[#FF8B8B]/20' : ''}
            ${wk.status === 'AVAILABLE' ? 'bg-emerald-500/10 border-emerald-500/30' : ''}
            ${wk.status === 'SPECULATIVE' ? 'bg-blue-500/10 border-blue-500/30 border-dashed' : ''}
          `}>
             <span className="text-[8px] font-black text-gray-500 uppercase mb-1">{wk.label}</span>
             <span className={`text-[10px] font-black uppercase ${wk.status === 'LOCKED' ? 'text-[#FF8B8B]' : wk.status === 'AVAILABLE' ? 'text-emerald-400' : 'text-blue-400'}`}>{wk.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MobileEcosystemView = () => (
  <div className="max-w-[1400px] w-full flex flex-col items-center">
    {/* Internal Header Removed for Slide Clarity */}
    <div className="flex gap-12 items-end justify-center">
      <div className="transform -rotate-6 translate-x-12 transition-all hover:rotate-0 hover:-translate-y-12 cursor-pointer">
        <MobileFrame title="Timeline Signaling" scale={0.9} className="border-[#FF8B8B]/20"><TimelineContent /></MobileFrame>
      </div>
      <div className="z-40 transition-all hover:scale-105 hover:-translate-y-16 cursor-pointer">
        <MobileFrame title="Marketplace Match" scale={1.0} className="border-[#FF8B8B]/20 shadow-[0_40px_80px_rgba(255,139,139,0.3)]">
          <div className="p-8 pt-12 text-left space-y-8 h-full bg-[#0a0c10]">
            <h3 className="text-2xl font-black font-bold uppercase text-white tracking-tight" style={{ fontFamily: 'Oswald' }}>The Match Board</h3>
            <div className="space-y-4 flex-1 overflow-y-auto pr-1">
              {MATCH_BOARD_DATA.map(job => (
                <div key={job.id} className="p-5 bg-white/5 rounded-2xl border border-white/5 space-y-1.5 transition-colors hover:bg-white/10">
                  <div className="flex justify-between items-center"><h4 className="text-[10px] font-black uppercase text-white leading-tight">{job.title}</h4><span className="text-[9px] font-black text-[#FF8B8B]">{job.match}%</span></div>
                  <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">{job.partner} / {job.studio}</div>
                </div>
              ))}
            </div>
            <div className="bg-[#FF8B8B] p-5 rounded-2xl text-center shadow-xl shadow-[#FF8B8B]/20 shrink-0 text-black font-black text-[9px] uppercase tracking-widest">Search 12,400+ Roles</div>
          </div>
        </MobileFrame>
      </div>
      <div className="transform rotate-6 -translate-x-12 transition-all hover:rotate-0 hover:-translate-y-12 cursor-pointer">
        <MobileFrame title="Verified Ledger" scale={0.9} className="border-[#FF8B8B]/20">
          <div className="p-8 pt-12 text-left space-y-10 bg-gradient-to-b from-emerald-950/30 to-[#0a0c10] h-full flex flex-col">
            <h3 className="text-2xl font-bold uppercase text-white tracking-tight" style={{ fontFamily: 'Oswald' }}>Personnel Ledger</h3>
            <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 text-center shadow-2xl flex-1 flex flex-col justify-center">
              <div className="text-[9px] font-black text-emerald-500 uppercase mb-2 tracking-[0.4em]">Lifetime Yield</div>
              <div className="text-4xl font-bold text-white" style={{ fontFamily: 'Oswald' }}>$482,900</div>
            </div>
            <div className="space-y-4 shrink-0">
               <div className="p-5 bg-white/5 rounded-2xl flex justify-between items-center border border-white/5">
                 <div>
                   <span className="text-[10px] font-black text-white/30 uppercase block tracking-widest">Next Payout</span>
                   <span className="text-lg font-bold text-[#FF8B8B]" style={{ fontFamily: 'Oswald' }}>$3,200</span>
                 </div>
                 <TrendingUp size={24} className="text-emerald-500" />
               </div>
               <div className="bg-emerald-500 text-black p-4 rounded-xl text-center font-black uppercase tracking-widest text-[9px] shadow-xl shadow-emerald-500/20">Request Early Payout</div>
            </div>
          </div>
        </MobileFrame>
      </div>
    </div>
  </div>
);
