
import React from 'react';
import { Award, BookOpen, Star, Lock, Monitor } from 'lucide-react';
import { DashboardContent } from './PersonnelPulseView';

const SKILLS_DATA = [
  { name: 'Nuke', value: 98 },
  { name: 'Python', value: 75 },
  { name: 'Houdini', value: 40 },
  { name: 'Unreal', value: 65 },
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
      <div className="mx-auto bg-black/30 px-12 py-1.5 rounded-full text-[9px] font-black text-white/10 uppercase tracking-[0.5em]">mota.io/crew/integrated-hub</div>
    </div>
    <div className="flex-1 bg-[#0a0c10] overflow-y-auto custom-scrollbar">
      {children}
    </div>
  </div>
);

const CrewGrowthContent = () => (
  <div className="p-10 space-y-10 text-left bg-[#0a0c10] h-full">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="text-4xl font-bold text-white uppercase tracking-tighter leading-none mb-1" style={{ fontFamily: 'Oswald' }}>Growth & Academy</h1>
        <span className="text-[9px] font-black text-[#FF8B8B] uppercase tracking-[0.4em]">Mota Mastery & Skill Loops</span>
      </div>
      <div className="bg-[#FF8B8B]/10 px-4 py-1.5 rounded-full border border-[#FF8B8B]/20 flex items-center gap-2">
        <Award size={12} className="text-[#FF8B8B]" />
        <span className="text-[9px] font-black text-[#FF8B8B] uppercase tracking-widest">Mastery Level 4</span>
      </div>
    </header>

    <div className="grid grid-cols-2 gap-8">
      <div className="bg-[#1a1c23] p-8 rounded-3xl border border-white/5 flex flex-col justify-between">
        <div>
          <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6">Skill Proficiency Index</h4>
          <div className="space-y-5">
             {SKILLS_DATA.map((skill, i) => (
               <div key={i} className="space-y-2">
                 <div className="flex justify-between text-[9px] font-black uppercase">
                   <span className="text-white/60">{skill.name}</span>
                   <span className="text-[#FF8B8B]">{skill.value}%</span>
                 </div>
                 <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                   <div className="h-full bg-[#FF8B8B]" style={{ width: `${skill.value}%` }} />
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
      
      <div className="space-y-6">
        <div className="bg-[#1a1c23] p-6 rounded-2xl border border-white/5">
          <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Academy Tracks</h4>
          <div className="space-y-3">
             <div className="p-4 bg-black/40 rounded-xl border-l-4 border-[#FF8B8B] flex justify-between items-center">
               <div>
                  <div className="text-[10px] font-black text-white uppercase">Pipeline TD Mastery</div>
                  <div className="text-[8px] text-gray-500 uppercase font-black tracking-widest mt-1">82% Complete</div>
               </div>
               <BookOpen size={16} className="text-[#FF8B8B]" />
             </div>
             <div className="p-4 bg-black/40 rounded-xl border-l-4 border-gray-700 flex justify-between items-center">
               <div>
                  <div className="text-[10px] font-black text-white/40 uppercase">Water Simulations</div>
                  <div className="text-[8px] text-gray-600 uppercase font-black tracking-widest mt-1">Available Level 5</div>
               </div>
               <Lock size={16} className="text-gray-700" />
             </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-[#FF8B8B] to-[#ff7676] p-6 rounded-2xl text-black">
           <Star size={24} className="mb-2 opacity-50" />
           <h3 className="text-xl font-bold uppercase tracking-tight" style={{ fontFamily: 'Oswald' }}>Elite Status</h3>
           <p className="text-[9px] font-black uppercase mt-1 opacity-60">Priority matching for Studio Lead roles.</p>
        </div>
      </div>
    </div>
  </div>
);

export const CrewIntegratedPortalView = () => (
  <div className="max-w-[1600px] w-full flex flex-col items-center px-12">
    <div className="mb-16 text-center">
      <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-[#FF8B8B] mb-4">Integrated Crew Portals</h2>
      <h1 className="text-7xl font-bold uppercase tracking-tighter text-white" style={{ fontFamily: 'Oswald' }}>Artist Professional Loop</h1>
    </div>
    <div className="grid grid-cols-2 gap-12 w-full">
       <div className="transform hover:-translate-y-4 transition-transform duration-500">
          <div className="mb-6 flex items-center gap-4 text-left">
            <div className="w-10 h-10 bg-[#FF8B8B]/10 rounded-xl flex items-center justify-center"><Monitor className="text-[#FF8B8B]" size={20} /></div>
            <div>
              <h3 className="text-xl font-bold uppercase tracking-tight text-white" style={{ fontFamily: 'Oswald' }}>Personnel Pulse</h3>
              <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Main Mission Control Dashboard</p>
            </div>
          </div>
          <LaptopFrame scale={0.9}><DashboardContent /></LaptopFrame>
       </div>
       <div className="transform hover:-translate-y-4 transition-transform duration-500">
          <div className="mb-6 flex items-center gap-4 text-left">
            <div className="w-10 h-10 bg-[#FF8B8B]/10 rounded-xl flex items-center justify-center"><Award className="text-[#FF8B8B]" size={20} /></div>
            <div>
              <h3 className="text-xl font-bold uppercase tracking-tight text-white" style={{ fontFamily: 'Oswald' }}>Mota Academy</h3>
              <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Skills Matrix & Growth XP</p>
            </div>
          </div>
          <LaptopFrame scale={0.9}><CrewGrowthContent /></LaptopFrame>
       </div>
    </div>
  </div>
);
