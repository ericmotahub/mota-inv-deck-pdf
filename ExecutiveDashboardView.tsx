import React from 'react';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from 'recharts';
import { ChevronRight, ArrowUpRight, MoreHorizontal } from 'lucide-react';

const CHART_DATA = [
  { name: 'Oct', awarded: 2000, speculative: 3500, capacity: 85 },
  { name: 'Nov', awarded: 2800, speculative: 4200, capacity: 82 },
  { name: 'Dec', awarded: 2400, speculative: 4500, capacity: 88 },
  { name: 'Jan', awarded: 1500, speculative: 5200, capacity: 60 },
  { name: 'Feb', awarded: 1000, speculative: 6200, capacity: 48 },
];

const KpiCard = ({ title, value, trend, trendColor = "text-emerald-500", subtext, statusTag }: any) => (
  <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5 flex flex-col justify-between h-40">
    <div className="space-y-1">
      <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{title}</div>
      <div className="text-4xl font-oswald font-bold text-white tracking-tight">{value}</div>
    </div>
    <div className="flex justify-between items-end">
      <div className="text-[10px] text-gray-500 font-medium">{subtext}</div>
      {trend && <div className={`text-[11px] font-black ${trendColor}`}>{trend}</div>}
      {statusTag && <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${trendColor === 'text-emerald-500' ? 'bg-emerald-500/10' : 'bg-yellow-500/10'} ${trendColor}`}>{statusTag}</div>}
    </div>
  </div>
);

const ExecContact = ({ name, role, lastContact, status }: any) => (
  <div className="bg-[#141414] p-5 rounded-xl border border-white/5 group transition-all hover:bg-white/[0.03]">
    <div className="flex justify-between items-start mb-1">
      <h4 className="text-sm font-bold text-white tracking-tight">{name}</h4>
      <span className="text-[8px] font-black uppercase tracking-widest text-[#d97706] bg-[#d97706]/10 px-2 py-0.5 rounded">{status}</span>
    </div>
    <div className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-4">{role}</div>
    <div className="flex justify-between items-center">
      <span className="text-[9px] text-gray-600 font-bold uppercase tracking-wider">Last Contact: {lastContact}</span>
      <button className="text-[9px] font-black uppercase tracking-widest text-[#FF8B8B] flex items-center gap-1 group-hover:gap-2 transition-all">
        Poke Lead <ChevronRight size={10} />
      </button>
    </div>
  </div>
);

export const ExecutiveDashboardView = () => {
  return (
    <div className="w-full h-full bg-[#0a0a0a] text-white flex flex-col p-8 font-['Inter'] overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <div className="flex items-center gap-2 text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] mb-2">
            <span>Vertex Global Control</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full" />
            <span>Global Executive Mission Control</span>
          </div>
          <h1 className="text-5xl font-oswald font-bold uppercase tracking-tighter leading-none">Executive Dashboard</h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="bg-[#121212] border border-white/5 px-4 py-2 rounded-full flex items-center gap-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">Status: Stable Operational Hubs</span>
          </div>
          <button className="bg-[#FF8B8B] text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-[0_10px_20px_rgba(255,139,139,0.2)] hover:scale-105 transition-transform">
            Strategic Pipeline Review
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <KpiCard title="Weighted Pipeline" value="$14.2M" trend="+12%" subtext="Across all Vertex hubs" />
        <KpiCard title="Project Margin (AVG)" value="31.2%" trend="+6.2%" subtext="Target: 25.0%" />
        <KpiCard title="Unbilled Revenue" value="$4.8M" trendColor="text-[#d97706]" statusTag="Critical" subtext="WIP pending invoice" />
        <KpiCard title="Market Liquidity" value="84 Artists" statusTag="High" subtext="Ready for hire (30d)" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-8 flex-1 min-h-0">
        {/* Chart Area */}
        <div className="col-span-8 bg-[#1a1a1a] rounded-[2.5rem] border border-white/5 p-10 flex flex-col">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-xl font-oswald font-bold uppercase text-white mb-1">Financial Burn vs Global Capacity</h3>
              <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Cross-hub utilization overlaying project burn</p>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#FF8B8B]" />
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Awarded Rev</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#3b82f6]" />
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Speculative Rev</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-[1px] border-t border-dashed border-white/40" />
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Avg Capacity %</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorAwarded" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF8B8B" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#FF8B8B" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSpec" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                {/* Fixed: textTransform is not a valid attribute on SVGTextElement props. Use tickFormatter for uppercase labels instead. */}
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 10, fontWeight: 800}} tickFormatter={(val) => val.toUpperCase()} dy={10} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 10, fontWeight: 800}} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 10, fontWeight: 800}} />
                <Area yAxisId="left" type="monotone" dataKey="speculative" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSpec)" />
                <Area yAxisId="left" type="monotone" dataKey="awarded" stroke="#FF8B8B" strokeWidth={3} fillOpacity={1} fill="url(#colorAwarded)" />
                <Line yAxisId="right" type="monotone" dataKey="capacity" stroke="#fff" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-span-4 bg-[#1a1a1a] rounded-[2.5rem] border border-white/5 p-8 flex flex-col gap-8">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-black text-gray-500 uppercase tracking-[0.2em]">Relationship Vitality</h3>
            <button className="text-[9px] font-black uppercase text-gray-400 flex items-center gap-1 hover:text-white transition-colors">
              Exec Directory <ChevronRight size={12} />
            </button>
          </div>

          <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            <ExecContact name="James Miller" role="VP Production @ Netflix" lastContact="32 Days Ago" status="Neglected" />
            <ExecContact name="Eric Kohler" role="SVP Physical Production @ Warner Bros. Discovery" lastContact="32 Days Ago" status="Neglected" />
            <ExecContact name="Joe Letteri" role="Creative Director @ Wētā FX" lastContact="32 Days Ago" status="Neglected" />
          </div>
        </div>
      </div>

      {/* Footer Preview Row */}
      <div className="mt-8 flex justify-between items-center px-4">
        <div className="flex items-center gap-8">
          <div>
            <h4 className="text-[11px] font-oswald font-bold text-white uppercase tracking-tighter mb-1">Pipeline Snapshot</h4>
            <div className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Status of qualified leads and engaged bids</div>
          </div>
          <button className="text-[9px] font-black text-[#FF8B8B] uppercase tracking-widest flex items-center gap-2">
            Full Pipeline Detail <ChevronRight size={12} />
          </button>
        </div>
        
        <div className="flex items-center gap-12">
          <div className="flex flex-col gap-1">
             <div className="flex justify-between text-[8px] font-black uppercase tracking-widest">
               <span className="text-gray-500">Vertex Hub Capacity</span>
             </div>
             <div className="flex items-center gap-4">
               <span className="text-[10px] font-bold text-white uppercase min-w-[100px]">London (Soho)</span>
               <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden">
                 <div className="h-full bg-[#FF8B8B]" style={{width: '92%'}} />
               </div>
               <span className="text-[10px] font-black text-[#FF8B8B]">92% Utilized</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};