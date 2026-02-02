
import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ChevronRight, MessageSquare, Calendar, ExternalLink } from 'lucide-react';

const REVENUE_DATA = [
  { month: 'Oct', revenue: 5000 },
  { month: 'Nov', revenue: 6200 },
  { month: 'Dec', revenue: 5800 },
  { month: 'Jan', revenue: 7500 },
  { month: 'Feb', revenue: 7133 },
];

const KpiCard = ({ label, value, subValue, trend, trendColor = "text-emerald-500", rightLabel }: any) => (
  <div className="bg-[#1a1a1a] p-6 rounded-3xl border border-white/5 flex flex-col justify-between h-44 shadow-xl">
    <div className="space-y-1">
      <div className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{label}</div>
      <div className="text-5xl font-oswald font-bold text-white tracking-tight">{value}</div>
      <div className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">{subValue}</div>
    </div>
    <div className="flex justify-between items-end">
      {trend ? <div className={`text-[11px] font-black ${trendColor}`}>{trend}</div> : <div />}
      {rightLabel && <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{rightLabel}</div>}
    </div>
  </div>
);

const InsightBar = ({ city, status, percent, color = "bg-mota-pink", statusColor = "text-mota-pink" }: any) => (
  <div className="space-y-2">
    <div className="flex justify-between items-end">
      <span className="text-[10px] font-black text-white uppercase tracking-widest">{city}</span>
      <span className={`text-[9px] font-black uppercase tracking-widest ${statusColor}`}>{status} ({percent}%)</span>
    </div>
    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full`} style={{ width: `${percent}%` }} />
    </div>
  </div>
);

export const PersonnelPulseDashboardView = () => {
  return (
    <div className="w-full h-full bg-[#0d0f12] text-white flex flex-col p-10 font-['Inter'] overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-start mb-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Artist Command</span>
            <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[8px] font-black uppercase tracking-widest text-emerald-500">Status: Active Service</span>
            </div>
          </div>
          <h1 className="text-6xl font-oswald font-bold uppercase tracking-tighter leading-none">Personnel Pulse</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-white/5 border border-white/10 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[9px] hover:bg-white/10 transition-all">
            Update Availability
          </button>
          <button className="bg-mota-pink text-black px-8 py-3 rounded-xl font-black uppercase tracking-widest text-[9px] shadow-[0_10px_30px_rgba(255,139,139,0.3)] hover:scale-105 transition-all">
            Submit Timesheet
          </button>
        </div>
      </div>

      {/* Top KPI Row */}
      <div className="grid grid-cols-4 gap-6 mb-10">
        <KpiCard label="YTD Earnings" value="$84,250" subValue="USD Gross" trend="+12.4%" />
        <KpiCard label="Next Payout" value="$3,200" subValue="Vertex VFX / Alpha" rightLabel="Oct 15" />
        <KpiCard label="Market Pulse" value="HIGH" subValue="Demand up 14% in London" rightLabel="Nuke" trendColor="text-emerald-500" />
        <KpiCard label="Academy Credit" value="Level 4" subValue="Mastering Unreal 5.4" trend="+85XP" trendColor="text-emerald-500" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-8 flex-1 min-h-0">
        {/* Current Deployment */}
        <div className="col-span-4 flex flex-col gap-6">
          <div className="bg-[#1a1a1a] rounded-[2.5rem] border border-white/5 overflow-hidden flex flex-col flex-1 shadow-2xl">
            <div className="bg-mota-pink p-8 text-black flex flex-col justify-between relative h-1/2">
              <div className="absolute top-6 right-8 w-20 h-20 bg-black/5 rounded-full flex items-center justify-center">
                 <span className="text-4xl font-black">!</span>
              </div>
              <div className="space-y-1">
                <div className="text-[9px] font-black uppercase tracking-[0.3em] opacity-60">Current Deployment</div>
                <h2 className="text-4xl font-oswald font-bold uppercase tracking-tighter italic">Project Alpha</h2>
              </div>
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <div className="text-[8px] font-black uppercase tracking-widest opacity-60">Lead Supervisor</div>
                  <div className="text-xs font-black border-b border-black/20 pb-0.5">David Chen</div>
                </div>
                <div className="text-right space-y-1">
                  <div className="text-[8px] font-black uppercase tracking-widest opacity-60">Sequence</div>
                  <div className="text-xs font-black">SQ010 - Hero</div>
                </div>
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Contract Progress</span>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">74% Utilized</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-mota-pink" style={{ width: '74%' }} />
                </div>
                <div className="flex justify-between text-[8px] font-black text-gray-700 uppercase tracking-widest">
                  <span>Nov 15</span>
                  <span>Mar 01</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <button className="bg-white/[0.03] border border-white/5 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/[0.07] transition-all">
                  Open Comms
                </button>
                <button className="bg-white/[0.03] border border-white/5 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/[0.07] transition-all">
                  View Timeline
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Territory Insights */}
        <div className="col-span-4 bg-[#1a1a1a] rounded-[2.5rem] border border-white/5 p-10 flex flex-col shadow-2xl">
          <div className="flex items-center gap-2 mb-10">
            <h3 className="text-sm font-black text-blue-400 uppercase tracking-[0.4em]">Territory Insights</h3>
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
          </div>
          <div className="flex-1 flex flex-col justify-center space-y-8">
            <InsightBar city="London" status="Scarce" percent={92} />
            <div className="text-[8px] font-black text-emerald-500/60 uppercase tracking-widest -mt-4 pl-1">Tax Update Positive</div>
            <InsightBar city="Dublin" status="Nominal" percent={64} color="bg-blue-500" statusColor="text-blue-400" />
            <div className="text-[8px] font-black text-gray-600 uppercase tracking-widest -mt-4 pl-1">Netflix Vol Up</div>
            <InsightBar city="Vancouver" status="Nominal" percent={78} color="bg-blue-500" statusColor="text-blue-400" />
            <div className="text-[8px] font-black text-gray-600 uppercase tracking-widest -mt-4 pl-1">Labor Neutral</div>
            <InsightBar city="Sydney" status="Tight" percent={88} />
            <div className="text-[8px] font-black text-gray-600 uppercase tracking-widest -mt-4 pl-1">Disney Post Inbound</div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/5">
            <p className="text-[10px] text-gray-600 italic leading-relaxed text-center px-4">
              "Deep Comp skills are currently commanding a 12% premium in London."
            </p>
          </div>
        </div>

        {/* Personal Dossier */}
        <div className="col-span-4 flex flex-col gap-8">
          <div className="bg-[#1a1a1a] rounded-[2.5rem] border border-white/5 p-10 flex flex-col items-center justify-center flex-1 shadow-2xl relative overflow-hidden">
             {/* Decorative glow in corner */}
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 blur-3xl rounded-full" />
             
             <div className="text-[9px] font-black text-gray-600 uppercase tracking-[0.4em] mb-8">Personal Dossier</div>
             
             {/* Circular Index Gauge */}
             <div className="relative w-48 h-48 flex items-center justify-center mb-8">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                  <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={552.92} strokeDashoffset={552.92 * (1 - 0.982)} className="text-mota-pink" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-6xl font-oswald font-bold leading-none">982</span>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1">Index</span>
                </div>
             </div>

             <div className="text-center space-y-1 mb-10">
               <h3 className="text-3xl font-oswald font-bold uppercase tracking-tighter">Sarah Jenkins</h3>
               <div className="text-[10px] font-black text-mota-pink uppercase tracking-[0.2em]">Senior Nuke Compositor (Elite)</div>
             </div>

             <button className="w-full bg-white/[0.03] border border-white/5 py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/[0.07] transition-all">
               Manage Personal Dossier <ChevronRight size={14} className="text-mota-pink" />
             </button>
          </div>
        </div>
      </div>

      {/* Footer Preview Area */}
      <div className="mt-8 flex justify-between items-end border-t border-white/5 pt-8">
        <div>
          <h4 className="text-xl font-oswald font-bold uppercase text-white mb-1">Revenue Performance</h4>
          <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Gross artist revenue history</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-oswald font-bold text-emerald-500">$7,133</div>
          <div className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Avg Monthly Yield</div>
        </div>
      </div>
    </div>
  );
};
