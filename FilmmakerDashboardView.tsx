
import React from 'react';
import { Search, LayoutGrid, FileText, CheckSquare, MapPin, Info } from 'lucide-react';

const VENDORS = [
  { name: 'Vertex VFX', location: 'London (Soho)', service: 'Full Service', tax: '25.5%', avail: 'Avail Q4', active: true },
  { name: 'Nebula Studios', location: 'London (Shoreditch)', service: 'Animation', tax: '25.5%', avail: 'Limited', active: false },
  { name: 'Pixel Forge', location: 'Manchester', service: 'Compositing', tax: '25.5%', avail: 'Avail Now', active: false },
  { name: 'Ironclad Post', location: 'Bristol', service: 'Environments', tax: '25.5%', avail: 'Avail Q4', active: false },
  { name: 'North Star', location: 'Glasgow', service: 'Roto/Paint', tax: '25.5%', avail: 'Avail Now', active: false },
  { name: 'Quantum Arts', location: 'London (Soho)', service: 'FX', tax: '25.5%', avail: 'Limited', active: false },
];

export const FilmmakerDashboardView = () => {
  return (
    <div className="w-full h-full bg-[#0a0a0a] text-white flex font-['Inter'] overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-[#141414] border-r border-white/5 flex flex-col p-8 shrink-0">
        <div className="mb-12">
           <div className="text-[#FF8B8B] font-black text-3xl tracking-tighter" style={{ fontFamily: 'Inter' }}>mota</div>
        </div>
        
        <nav className="space-y-6 mb-12">
          <div className="flex items-center gap-3 text-white font-bold text-sm">
            <Search size={18} className="text-[#FF8B8B]" />
            <span>Vendor Search</span>
          </div>
          <div className="flex items-center gap-3 text-gray-500 font-bold text-sm">
            <LayoutGrid size={18} />
            <span>Project Slate</span>
          </div>
          <div className="flex items-center gap-3 text-gray-500 font-bold text-sm">
            <FileText size={18} />
            <span>Contracts</span>
          </div>
        </nav>

        <div className="space-y-8">
          <div>
            <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-4">Filters</div>
            <div className="space-y-4">
              {[
                { label: 'UK Vendors', checked: true },
                { label: 'Creature Exp.', checked: true },
                { label: 'Q4 Availability', checked: true },
                { label: 'Tax Credit > 25%', checked: false },
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded border flex items-center justify-center ${f.checked ? 'bg-[#FF8B8B] border-[#FF8B8B]' : 'border-white/20'}`}>
                    {f.checked && <CheckSquare size={12} className="text-black" />}
                  </div>
                  <span className={`text-[11px] font-bold ${f.checked ? 'text-white' : 'text-gray-500'}`}>{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-4">Capacity</div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded border border-white/20" />
                <span className="text-[11px] font-bold text-gray-500">Full Service</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded border border-white/20" />
                <span className="text-[11px] font-bold text-gray-500">Boutique</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Column */}
      <div className="w-[450px] bg-[#1a1a1a] flex flex-col shrink-0">
        <div className="p-10 pb-6">
          <h2 className="text-4xl font-oswald font-bold text-white uppercase tracking-tighter mb-1">United Kingdom</h2>
          <p className="text-[11px] font-bold text-gray-500">42 Partners Found matching criteria</p>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {VENDORS.map((v, i) => (
            <div 
              key={i} 
              className={`p-6 border-b border-white/5 flex flex-col gap-2 transition-all cursor-pointer hover:bg-white/[0.02] ${v.active ? 'bg-white/[0.04] border-l-[3px] border-l-[#FF8B8B]' : ''}`}
            >
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-white tracking-tight">{v.name}</h3>
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Tax: {v.tax}</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">{v.location} • {v.service}</div>
                <span className={`text-[11px] font-black uppercase tracking-widest ${v.avail.includes('Avail') ? 'text-emerald-500' : 'text-yellow-600'}`}>
                  {v.avail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column (Map View) */}
      <div className="flex-1 bg-[#222] relative">
        {/* Simple Abstract Map Representation */}
        <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <svg viewBox="0 0 800 600" className="absolute inset-0 w-full h-full fill-current text-[#141414]">
           <path d="M400,100 C450,120 500,100 550,120 C600,140 650,200 600,300 C550,400 500,500 400,550 C300,500 250,450 200,350 C150,250 200,150 300,100 Z" />
           <path d="M100,50 C150,80 120,150 180,200 C240,250 200,350 150,400 C100,450 50,350 20,250 C-10,150 50,50 100,50 Z" />
        </svg>

        {/* Floating Pins */}
        <div className="absolute top-[20%] left-[30%] text-[#FF8B8B] transform -translate-x-1/2 -translate-y-1/2 drop-shadow-lg"><MapPin size={28} fill="currentColor" /></div>
        <div className="absolute top-[40%] left-[25%] text-[#FF8B8B] transform -translate-x-1/2 -translate-y-1/2 drop-shadow-lg"><MapPin size={28} fill="currentColor" /></div>
        <div className="absolute top-[50%] left-[35%] text-[#FF8B8B] transform -translate-x-1/2 -translate-y-1/2 drop-shadow-lg opacity-80"><MapPin size={28} fill="currentColor" /></div>
        <div className="absolute top-[45%] left-[40%] text-[#FF8B8B] transform -translate-x-1/2 -translate-y-1/2 drop-shadow-lg opacity-60"><MapPin size={28} fill="currentColor" /></div>
        
        {/* Cluster */}
        <div className="absolute top-[60%] left-[50%] w-12 h-12 bg-[#FF8B8B]/20 rounded-full flex items-center justify-center border border-[#FF8B8B]/40 shadow-xl">
           <div className="w-8 h-8 bg-[#FF8B8B] rounded-full flex items-center justify-center text-black font-black text-xs">12</div>
        </div>

        {/* Legend Panel */}
        <div className="absolute top-10 right-10 bg-black/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 w-64 shadow-2xl space-y-4">
          <div className="flex justify-between items-center text-[11px] font-bold text-gray-400">
            <span>Region</span>
            <span className="text-white">UK / Europe</span>
          </div>
          <div className="flex justify-between items-center text-[11px] font-bold text-gray-400">
            <span>Incentive</span>
            <span className="text-white">25.5% - 34%</span>
          </div>
          <div className="flex justify-between items-center text-[11px] font-bold text-gray-400">
            <span>Total Cap</span>
            <span className="text-white">~4,500 Artists</span>
          </div>
        </div>
      </div>
    </div>
  );
};
