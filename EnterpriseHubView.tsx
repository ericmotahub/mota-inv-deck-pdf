
import React from 'react';
import { Briefcase, Layers, Users, Globe, BarChart3 } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer } from 'recharts';

const CAPACITY_DATA = [
  { name: 'Nuke', value: 85 },
  { name: 'FX', value: 45 },
  { name: 'Anim', value: 92 },
  { name: 'Light', value: 65 },
];

const LaptopFrame: React.FC<{ children: React.ReactNode; scale?: number }> = ({ children, scale = 1 }) => (
  <div 
    className="relative w-full max-w-[1100px] aspect-[16/10] bg-[#1a1c23] rounded-t-[3rem] border-[14px] border-[#1a1c23] shadow-[0_80px_120px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col"
    style={{ transform: `scale(${scale})` }}
  >
    <div className="h-10 bg-[#2a2d36] flex items-center px-8 gap-3 shrink-0">
      <div className="flex gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500/40" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
        <div className="w-3 h-3 rounded-full bg-green-500/40" />
      </div>
      <div className="mx-auto bg-black/30 px-12 py-1.5 rounded-full text-[9px] font-black text-white/10 uppercase tracking-[0.5em]">mota.io/enterprise/hub</div>
    </div>
    <div className="flex-1 bg-[#0a0c10] overflow-y-auto">
      {children}
    </div>
  </div>
);

const FacilityHubContent = () => (
  <div className="p-10 space-y-10 text-left bg-[#0a0c10] h-full">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="text-4xl font-bold text-white uppercase tracking-tighter leading-none mb-1" style={{ fontFamily: 'Oswald' }}>Facility Hub</h1>
        <span className="text-[9px] font-black text-[#FF8B8B] uppercase tracking-[0.4em]">Creative Partner Portal</span>
      </div>
      <div className="bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20 flex items-center gap-2">
        <Users size={12} className="text-emerald-400" />
        <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">128 Artists Managed</span>
      </div>
    </header>
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-1 space-y-4">
        <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Resource Capacity</h4>
        {CAPACITY_DATA.map((item, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between text-[8px] font-black uppercase">
              <span className="text-white/60">{item.name}</span>
              <span className={item.value > 80 ? 'text-[#FF8B8B]' : 'text-emerald-400'}>{item.value}%</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className={`h-full ${item.value > 80 ? 'bg-[#FF8B8B]' : 'bg-emerald-500'}`} style={{ width: `${item.value}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="col-span-2 bg-[#1a1c23] p-6 rounded-2xl border border-white/5">
        <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6">Utilization</h4>
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
             <BarChart data={CAPACITY_DATA}><Bar dataKey="value" fill="#FF8B8B" radius={[4, 4, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

const StudioAnalyticsContent = () => (
  <div className="p-10 space-y-10 text-left bg-[#0a0c10] h-full">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="text-4xl font-bold text-white uppercase tracking-tighter leading-none mb-1" style={{ fontFamily: 'Oswald' }}>Studio Analytics</h1>
        <span className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.4em]">Decision Portal</span>
      </div>
      <div className="bg-[#FF8B8B]/10 px-4 py-1.5 rounded-full border border-[#FF8B8B]/20 flex items-center gap-2">
        <Globe size={12} className="text-[#FF8B8B]" />
        <span className="text-[9px] font-black text-[#FF8B8B] uppercase tracking-widest">Global Scan</span>
      </div>
    </header>
    <div className="grid grid-cols-2 gap-8">
      <div className="bg-[#1a1c23] p-6 rounded-2xl border border-white/5">
        <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Market Scarcity Index</h4>
        <div className="space-y-4">
           {['London', 'Dublin', 'Vancouver'].map((hub, i) => (
             <div key={i} className="flex justify-between items-center">
               <span className="text-[10px] font-bold text-white/80">{hub}</span>
               <div className={`w-12 h-2 rounded-full ${i === 0 ? 'bg-[#FF8B8B]' : 'bg-white/10'}`} />
             </div>
           ))}
        </div>
      </div>
      <div className="bg-[#1a1c23] p-6 rounded-2xl border border-white/5 text-center">
        <BarChart3 className="mx-auto mb-4 text-[#FF8B8B]/40" size={32} />
        <h3 className="text-xl font-bold uppercase text-white tracking-tight" style={{ fontFamily: 'Oswald' }}>Bid Intelligence</h3>
      </div>
    </div>
  </div>
);

export const EnterpriseHubView = () => (
  <div className="max-w-[1600px] w-full flex flex-col items-center px-12">
    <div className="mb-16 text-center">
      <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-[#FF8B8B] mb-4">Strategic Enterprise Hub</h2>
      <h1 className="text-7xl font-bold uppercase tracking-tighter text-white" style={{ fontFamily: 'Oswald' }}>B2B Integrated Operations</h1>
    </div>
    <div className="grid grid-cols-2 gap-12 w-full">
       <div className="transform hover:-translate-y-4 transition-transform duration-500">
          <div className="mb-6 flex items-center gap-4 text-left">
            <div className="w-10 h-10 bg-[#FF8B8B]/10 rounded-xl flex items-center justify-center"><Briefcase className="text-[#FF8B8B]" size={20} /></div>
            <div>
              <h3 className="text-xl font-bold uppercase tracking-tight text-white" style={{ fontFamily: 'Oswald' }}>Facility Hub</h3>
            </div>
          </div>
          <LaptopFrame scale={0.9}><FacilityHubContent /></LaptopFrame>
       </div>
       <div className="transform hover:-translate-y-4 transition-transform duration-500">
          <div className="mb-6 flex items-center gap-4 text-left">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center"><Layers className="text-emerald-400" size={20} /></div>
            <div>
              <h3 className="text-xl font-bold uppercase tracking-tight text-white" style={{ fontFamily: 'Oswald' }}>Studio Intelligence</h3>
            </div>
          </div>
          <LaptopFrame scale={0.9}><StudioAnalyticsContent /></LaptopFrame>
       </div>
    </div>
  </div>
);
