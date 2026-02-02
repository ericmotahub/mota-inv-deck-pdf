
import React from 'react';
import { Rocket } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

export const EARNINGS_DATA = [
  { month: 'Jan', amount: 5200 },
  { month: 'Feb', amount: 6800 },
  { month: 'Mar', amount: 7500 },
  { month: 'Apr', amount: 8200 },
  { month: 'May', amount: 6000 },
  { month: 'Jun', amount: 9500 },
];

const LaptopFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative w-full max-w-[1100px] aspect-[16/10] bg-[#1a1c23] rounded-t-[3rem] border-[14px] border-[#1a1c23] shadow-[0_80px_120px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col">
    <div className="h-10 bg-[#2a2d36] flex items-center px-8 gap-3 shrink-0">
      <div className="flex gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500/40" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
        <div className="w-3 h-3 rounded-full bg-green-500/40" />
      </div>
      <div className="mx-auto bg-black/30 px-12 py-1.5 rounded-full text-[9px] font-black text-white/10 uppercase tracking-[0.5em]">mota.io/artist/command-center</div>
    </div>
    <div className="flex-1 bg-[#0a0c10] overflow-y-auto">
      {children}
    </div>
  </div>
);

export const VitalWidget: React.FC<{ label: string; value: string; trend: string; sub: string; color?: string }> = ({ label, value, trend, sub, color = 'text-white' }) => (
  <div className="bg-[#1a1c23] p-6 rounded-2xl border border-white/5 shadow-xl transition-all hover:border-[#FF8B8B]/20">
    <div className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-2">{label}</div>
    <div className="text-3xl font-bold tracking-tight mb-1 text-white">{value}</div>
    <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/5">
      <div className="text-[8px] text-gray-500 font-bold uppercase tracking-wide">{sub}</div>
      <div className={`text-[7px] font-black uppercase ${trend.includes('+') ? 'text-emerald-400' : 'text-[#FF8B8B]'}`}>{trend}</div>
    </div>
  </div>
);

export const DashboardContent = () => (
  <div className="p-10 space-y-10 text-left bg-[#0a0c10]">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="text-5xl font-bold text-white uppercase tracking-tighter leading-none mb-2" style={{ fontFamily: 'Oswald' }}>Personnel Pulse</h1>
        <div className="flex items-center gap-4">
          <span className="text-xs font-black text-[#FF8B8B] uppercase tracking-[0.5em]">Elite Tier Ops</span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Artist Index</span>
        <div className="text-3xl font-bold text-white tracking-tighter leading-none" style={{ fontFamily: 'Oswald' }}>982</div>
      </div>
    </header>

    <div className="grid grid-cols-4 gap-6">
      <VitalWidget label="Earnings" value="$84,250" trend="+12.4%" sub="YTD Gross Yield" />
      <VitalWidget label="Current Load" value="74%" trend="PROJECT ALPHA" sub="Vertex VFX" color="text-[#FF8B8B]" />
      <VitalWidget label="Market Heat" value="SCARCE" trend="HIGH DEMAND" sub="London / Dub" color="text-emerald-400" />
      <VitalWidget label="Next Payout" value="$3,200" trend="OCT 15" sub="Verified Ledger" />
    </div>

    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-8 space-y-8">
        <div className="bg-[#1a1c23] rounded-3xl border border-white/5 overflow-hidden flex flex-col shadow-2xl">
          <div className="bg-gradient-to-br from-[#FF8B8B] to-[#ff7676] p-8 text-black h-48 flex flex-col justify-between relative shrink-0">
            <Rocket size={64} className="absolute top-0 right-0 p-4 opacity-10" />
            <h3 className="text-4xl font-bold uppercase tracking-tighter mt-1" style={{ fontFamily: 'Oswald' }}>Project Alpha</h3>
            <div className="text-[9px] font-black uppercase tracking-widest opacity-60">Vertex VFX / Netflix</div>
          </div>
          <div className="p-8">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-3">
              <span className="text-gray-500">Contract Progress</span>
              <span className="text-white">74%</span>
            </div>
            <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden shadow-inner"><div className="h-full bg-[#FF8B8B]" style={{ width: '74%' }} /></div>
          </div>
        </div>
      </div>
      <div className="col-span-4 bg-[#1a1c23] p-8 rounded-3xl border border-white/5 shadow-2xl">
        <h3 className="text-xl font-bold uppercase text-white tracking-tight mb-6" style={{ fontFamily: 'Oswald' }}>Financial Projection</h3>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={EARNINGS_DATA}><Area type="monotone" dataKey="amount" stroke="#FF8B8B" fill="#FF8B8B" fillOpacity={0.1} strokeWidth={3} /></AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

export const PersonnelPulseView = () => (
  <div className="max-w-7xl w-full flex flex-col items-center">
    <div className="mb-12 text-center">
      <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-[#FF8B8B] mb-4">Command Center</h2>
      <h1 className="text-7xl font-bold uppercase tracking-tighter text-white" style={{ fontFamily: 'Oswald' }}>Mission Control</h1>
    </div>
    <LaptopFrame>
      <DashboardContent />
    </LaptopFrame>
  </div>
);
