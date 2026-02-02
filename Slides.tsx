
import React from 'react';
import { 
  Users, 
  Briefcase, 
  Film, 
  Zap, 
  Target, 
  TrendingUp, 
  ShieldCheck, 
  Clock, 
  DollarSign, 
  Globe, 
  BarChart3, 
  Cpu,
  Layers,
  ArrowRight,
  Lock,
  Monitor
} from 'lucide-react';
import { PersonnelPulseView, DashboardContent } from './PersonnelPulseView';
import { MobileEcosystemView } from './MobileEcosystemView';
import { CrewIntegratedPortalView } from './CrewIntegratedPortalView';

// --- Shared Components ---

const SlideWrapper: React.FC<{ children: React.ReactNode; className?: string; centered?: boolean }> = ({ children, className = "", centered = false }) => (
  <div className={`w-full h-full flex flex-col p-16 md:p-24 ${centered ? 'items-center justify-center text-center' : ''} ${className}`}>
    {children}
  </div>
);

const Headline: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <h2 className={`text-4xl md:text-6xl font-bold font-oswald uppercase tracking-tighter italic mb-8 ${className}`}>
    {children}
  </h2>
);

const SubHeadline: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <p className={`text-xl md:text-2xl font-light text-gray-400 max-w-3xl leading-relaxed ${className}`}>
    {children}
  </p>
);

const DashboardMock: React.FC<{ type: 'partner' | 'crew' | 'filmmaker' }> = ({ type }) => {
  if (type === 'partner') return <div className="scale-75 origin-top-right transform translate-x-12"><PersonnelPulseView /></div>;
  if (type === 'crew') return <div className="scale-75 origin-top-right transform translate-x-12"><CrewIntegratedPortalView /></div>;
  return (
    <div className="bg-[#1a1c23] w-full h-full rounded-3xl border border-white/10 p-8 flex flex-col gap-6 shadow-2xl">
      <div className="flex justify-between items-center border-b border-white/5 pb-4">
         <div className="text-sm font-black uppercase text-white tracking-widest">Project: Neon Horizon</div>
         <div className="px-3 py-1 bg-mota-pink/20 text-mota-pink rounded-full text-[10px] font-black uppercase">Active Evaluation</div>
      </div>
      <div className="grid grid-cols-2 gap-4 flex-1">
         <div className="bg-black/40 rounded-xl p-4 border border-white/5">
            <div className="text-[10px] font-black text-gray-500 uppercase mb-4">Vendor Shortlist</div>
            <div className="space-y-3">
               {['Vertex VFX', 'Nebula Studios', 'Framestore'].map(v => (
                 <div key={v} className="flex justify-between text-[10px] font-bold text-white uppercase border-b border-white/5 pb-2">
                   <span>{v}</span>
                   <span className="text-emerald-400">92% FIT</span>
                 </div>
               ))}
            </div>
         </div>
         <div className="bg-black/40 rounded-xl p-4 border border-white/5">
            <div className="text-[10px] font-black text-gray-500 uppercase mb-4">Comparison Matrix</div>
            <div className="h-24 bg-mota-pink/10 rounded-lg flex items-center justify-center">
               <BarChart3 className="text-mota-pink/40" />
            </div>
         </div>
      </div>
    </div>
  );
};

// --- Slide Components ---

export const Slide1 = () => (
  <div className="w-full h-full flex items-center justify-center bg-[#0f1115] relative overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
    
    {/* High-Fidelity Official Mota Logo Reconstruction */}
    <div className="z-10 scale-[1.5] md:scale-[2.2] flex items-center">
      <svg width="600" height="200" viewBox="0 0 600 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Shutter Icon (8-blade geometric ring) */}
        <g className="animate-[spin_40s_linear_infinite]" style={{ transformOrigin: '100px 100px' }}>
          {[
            { rotate: 0, x: 105, y: 35 },
            { rotate: 45, x: 145, y: 55 },
            { rotate: 90, x: 155, y: 105 },
            { rotate: 135, x: 135, y: 145 },
            { rotate: 180, x: 85, y: 155 },
            { rotate: 225, x: 45, y: 135 },
            { rotate: 270, x: 35, y: 85 },
            { rotate: 315, x: 55, y: 45 }
          ].map((blade, i) => (
            <rect 
              key={i}
              x={blade.x} y={blade.y} 
              width="48" height="24" 
              rx="6" 
              fill="#FF8B8B" 
              transform={`rotate(${blade.rotate} ${blade.x + 24} ${blade.y + 12})`}
            />
          ))}
        </g>
        
        {/* "mota" wordmark (Precisely matching the provided bold geometric font) */}
        <g transform="translate(220, 55)">
          {/* m */}
          <path d="M0 90V30H15V37C18 32 23 28 30 28C36 28 41 31 44 36C48 31 54 28 61 28C72 28 80 36 80 50V90H65V55C65 47 62 43 57 43C52 43 48 47 48 55V90H33V55C33 47 30 43 25 43C20 43 15 47 15 55V90H0Z" fill="#FF8B8B" />
          {/* o */}
          <path d="M135 60C135 77 125 92 107 92C89 92 79 77 79 60C79 43 89 28 107 28C125 28 135 43 135 60ZM120 60C120 50 115 42 107 42C99 42 94 50 94 60C94 70 99 78 107 78C115 78 120 70 120 60Z" fill="#FF8B8B" />
          {/* t */}
          <path d="M162 15V30H145V43H162V75C162 85 167 90 177 90C182 90 185 89 188 88V75C187 76 186 76 185 76C182 76 177 74 177 68V43H188V30H177V15H162Z" fill="#FF8B8B" />
          {/* a */}
          <path d="M245 90V75C240 86 230 92 218 92C204 92 195 83 195 68C195 53 206 45 228 45H245V41C245 35 240 31 232 31C225 31 219 33 216 38L205 31C211 20 221 16 235 16C252 16 261 25 261 42V90H245ZM245 56H231C218 56 211 60 211 68C211 76 216 80 223 80C231 80 240 76 245 68V56Z" fill="#FF8B8B" />
        </g>
        
        {/* Registered Trademark Symbol */}
        <circle cx="505" cy="65" r="10" stroke="#FF8B8B" strokeWidth="2" />
        <text x="500" y="70" fill="#FF8B8B" style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: '12px' }}>R</text>
      </svg>
    </div>
  </div>
);

export const Slide2 = () => (
  <SlideWrapper centered>
    <Headline className="text-mota-pink max-w-5xl">THE VFX INDUSTRY IS FRAGMENTED, UNSTABLE, AND OPERATING WITHOUT CLARITY.</Headline>
    <SubHeadline>
      Hollywood volatility, financial pressure, and disconnected systems have created uncertainty across the entire VFX ecosystem.
      <br /><br />
      Mota bridges these gaps by uniting Creative Partners, crew, and Filmmakers with the tools, insight, and connections needed to operate with confidence.
    </SubHeadline>
  </SlideWrapper>
);

export const Slide3 = () => (
  <SlideWrapper>
    <Headline>THE PROBLEM</Headline>
    <p className="text-xl text-gray-500 mb-16 max-w-3xl">A lack of transparency, access, and streamlined processes prevents the industry from operating efficiently.</p>
    <div className="grid grid-cols-3 gap-12">
      <div className="space-y-4">
        <div className="w-12 h-12 bg-mota-pink/10 rounded-xl flex items-center justify-center mb-6"><Briefcase className="text-mota-pink" /></div>
        <h3 className="text-2xl font-oswald font-bold uppercase text-white">CREATIVE PARTNERS</h3>
        <p className="text-gray-400">Struggle to consistently access the right opportunities and position themselves correctly.</p>
      </div>
      <div className="space-y-4">
        <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6"><Users className="text-emerald-500" /></div>
        <h3 className="text-2xl font-oswald font-bold uppercase text-white">CREW</h3>
        <p className="text-gray-400">Face instability and limited visibility into long-term career paths.</p>
      </div>
      <div className="space-y-4">
        <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6"><Film className="text-blue-500" /></div>
        <h3 className="text-2xl font-oswald font-bold uppercase text-white">FILMMAKERS</h3>
        <p className="text-gray-400">Navigate fragmented vendor ecosystems with incomplete, outdated, or unreliable information.</p>
      </div>
    </div>
  </SlideWrapper>
);

export const Slide4 = () => (
  <SlideWrapper>
    <Headline>WHY NOW</Headline>
    <p className="text-xl text-gray-500 mb-16">The industry is being forced to change how it operates.</p>
    <div className="space-y-8 max-w-4xl">
      <div className="flex gap-8 items-start border-l-2 border-mota-pink pl-12 py-4">
        <div className="text-2xl font-oswald font-bold uppercase text-white w-48 shrink-0">FILMMAKERS</div>
        <p className="text-xl text-gray-400">Are under pressure to control budgets and reduce risk.</p>
      </div>
      <div className="flex gap-8 items-start border-l-2 border-mota-pink pl-12 py-4">
        <div className="text-2xl font-oswald font-bold uppercase text-white w-48 shrink-0">CREATIVE PARTNERS</div>
        <p className="text-xl text-gray-400">Need clearer pipelines, smarter positioning, and more predictable business development.</p>
      </div>
      <div className="flex gap-8 items-start border-l-2 border-mota-pink pl-12 py-4">
        <div className="text-2xl font-oswald font-bold uppercase text-white w-48 shrink-0">CREW</div>
        <p className="text-xl text-gray-400">Lack a centralized system that provides continuity and opportunity across projects.</p>
      </div>
    </div>
  </SlideWrapper>
);

export const Slide5 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-2 gap-16 items-center">
      <div className="space-y-12">
        <Headline>MOTA IS ACTIVE IN MARKET TODAY</Headline>
        <p className="text-xl text-gray-400 leading-relaxed">
          Mota is operating as a Phase 1 business, delivering immediate value through a hands-on service layer while building the foundation for a scalable platform.
        </p>
        <div className="space-y-4">
          <h4 className="text-mota-pink font-bold uppercase tracking-widest text-sm">What is live today</h4>
          <ul className="space-y-2 text-white/80 font-medium">
            <li className="flex items-center gap-2"><ArrowRight size={14} /> Creative Partner network and business development</li>
            <li className="flex items-center gap-2"><ArrowRight size={14} /> Hands-on recruitment and hiring support</li>
            <li className="flex items-center gap-2"><ArrowRight size={14} /> Filmmaker-to-creative partner relationship and trust</li>
          </ul>
        </div>
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 italic text-gray-500">
          "The industry is willing to pay today for clarity, access, and execution, without waiting for a fully automated platform."
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-12 relative">
         <div className="w-32 h-32 bg-mota-pink rounded-full flex items-center justify-center font-oswald font-black text-black text-2xl animate-pulse">MOTA</div>
         <div className="grid grid-cols-3 gap-8 w-full text-center">
            <div className="flex flex-col items-center gap-2"><div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center"><Briefcase /></div><span className="text-[10px] font-black uppercase">Partners</span></div>
            <div className="flex flex-col items-center gap-2"><div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center"><Users /></div><span className="text-[10px] font-black uppercase">Crew</span></div>
            <div className="flex flex-col items-center gap-2"><div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center"><Film /></div><span className="text-[10px] font-black uppercase">Filmmakers</span></div>
         </div>
      </div>
    </div>
  </SlideWrapper>
);

export const Slide6 = () => (
  <SlideWrapper centered>
    <Headline>ONE ECOSYSTEM. THREE DISTINCT SOLUTIONS.</Headline>
    <p className="text-xl text-gray-500 mb-16 max-w-4xl mx-auto">Mota is designed to serve each part of the VFX industry while strengthening the whole.</p>
    <div className="flex justify-center items-center gap-24 relative">
       <div className="text-center space-y-4">
          <div className="w-24 h-24 rounded-full border-4 border-mota-pink mx-auto flex items-center justify-center"><Briefcase className="text-mota-pink" size={32} /></div>
          <p className="text-sm font-black uppercase text-white/60">Creative Partners gain visibility.</p>
       </div>
       <div className="text-center space-y-4">
          <div className="w-24 h-24 rounded-full border-4 border-emerald-500 mx-auto flex items-center justify-center"><Users className="text-emerald-500" size={32} /></div>
          <p className="text-sm font-black uppercase text-white/60">Crew gain identity.</p>
       </div>
       <div className="text-center space-y-4">
          <div className="w-24 h-24 rounded-full border-4 border-blue-500 mx-auto flex items-center justify-center"><Film className="text-blue-500" size={32} /></div>
          <p className="text-sm font-black uppercase text-white/60">Filmmakers gain clarity.</p>
       </div>
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[2px] bg-white/5 -z-10"></div>
    </div>
  </SlideWrapper>
);

export const Slide7 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-12 gap-16 items-start">
      <div className="col-span-5 space-y-8">
        <h4 className="text-mota-pink font-black uppercase tracking-widest text-xs">SOLUTION SECTION</h4>
        <Headline>FOR CREATIVE PARTNERS</Headline>
        <p className="text-xl text-gray-500">A centralized system for business development and operational clarity.</p>
        <ul className="space-y-6 text-xl text-white/80">
          <li className="flex items-start gap-4"><ShieldCheck className="text-mota-pink shrink-0 mt-1" /> Hollywood insight to support strategic decisions</li>
          <li className="flex items-start gap-4"><ShieldCheck className="text-mota-pink shrink-0 mt-1" /> Direct visibility to Filmmakers and opportunities</li>
          <li className="flex items-start gap-4"><ShieldCheck className="text-mota-pink shrink-0 mt-1" /> Clear positioning of capabilities and availability</li>
          <li className="flex items-start gap-4"><ShieldCheck className="text-mota-pink shrink-0 mt-1" /> Workforce planning and hiring support</li>
        </ul>
      </div>
      <div className="col-span-7 h-[600px] relative">
         <DashboardMock type="partner" />
      </div>
    </div>
  </SlideWrapper>
);

export const Slide8 = () => (
  <div className="w-full h-full grid grid-cols-4 grid-rows-2 gap-4 p-4 bg-black">
    <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden bg-[#1a1c23]"><DashboardContent /></div>
    <div className="col-span-1 row-span-1 rounded-2xl bg-white/5 flex items-center justify-center font-oswald font-bold text-2xl uppercase italic opacity-20">Capability Tags</div>
    <div className="col-span-1 row-span-1 rounded-2xl bg-white/5 flex items-center justify-center font-oswald font-bold text-2xl uppercase italic opacity-20">Partner Slate</div>
    <div className="col-span-2 row-span-1 rounded-2xl bg-mota-pink/10 flex items-center justify-center font-oswald font-bold text-3xl uppercase italic text-mota-pink/30">Hiring Workflow</div>
    <div className="absolute bottom-10 left-10 text-[10px] font-black uppercase tracking-[0.5em] text-white/30">Creative Partner platform views</div>
  </div>
);

export const Slide9 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-12 gap-16 items-start">
      <div className="col-span-5 space-y-8">
        <Headline>FOR VFX CREW</Headline>
        <p className="text-xl text-gray-500">Tools that reduce instability and support long-term careers.</p>
        <ul className="space-y-6 text-xl text-white/80">
          <li className="flex items-start gap-4"><ShieldCheck className="text-emerald-500 shrink-0 mt-1" /> Professional profiles with credits and reels</li>
          <li className="flex items-start gap-4"><ShieldCheck className="text-emerald-500 shrink-0 mt-1" /> Availability and visibility across employers</li>
          <li className="flex items-start gap-4"><ShieldCheck className="text-emerald-500 shrink-0 mt-1" /> Clearer access to opportunities</li>
          <li className="flex items-start gap-4"><ShieldCheck className="text-emerald-500 shrink-0 mt-1" /> Education, community, and mentorship</li>
        </ul>
      </div>
      <div className="col-span-7 h-[600px]">
        <DashboardMock type="crew" />
      </div>
    </div>
  </SlideWrapper>
);

export const Slide10 = () => (
  <div className="w-full h-full bg-black relative">
    <MobileEcosystemView />
  </div>
);

export const Slide11 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-12 gap-16 items-start">
      <div className="col-span-5 space-y-8">
        <Headline>FOR FILMMAKERS</Headline>
        <p className="text-xl text-gray-500">Clearer planning and more confident vendor decisions.</p>
        <ul className="space-y-6 text-xl text-white/80">
          <li className="flex items-start gap-4"><ShieldCheck className="text-blue-500 shrink-0 mt-1" /> Improved visibility into Partner capabilities</li>
          <li className="flex items-start gap-4"><ShieldCheck className="text-blue-500 shrink-0 mt-1" /> Curated vendor shortlists based on fit and timing</li>
          <li className="flex items-start gap-4"><ShieldCheck className="text-blue-500 shrink-0 mt-1" /> Support navigating capacity, scale, and complexity</li>
          <li className="flex items-start gap-4"><ShieldCheck className="text-blue-500 shrink-0 mt-1" /> Direct access to trusted Creative Partners and crew</li>
        </ul>
      </div>
      <div className="col-span-7 h-[600px] flex items-center justify-center">
        <DashboardMock type="filmmaker" />
      </div>
    </div>
  </SlideWrapper>
);

export const Slide12 = () => (
  <div className="w-full h-full grid grid-cols-3 grid-rows-2 gap-4 p-4 bg-black">
    <div className="col-span-2 row-span-1 rounded-2xl bg-white/5 p-8 flex flex-col justify-end"><h4 className="text-4xl font-oswald font-black uppercase text-white/10 italic">Project Dashboards</h4></div>
    <div className="col-span-1 row-span-2 rounded-2xl bg-blue-500/10 p-8 flex items-center justify-center"><h4 className="text-4xl font-oswald font-black uppercase text-blue-500/20 italic rotate-90">Vendor Evaluation</h4></div>
    <div className="col-span-1 row-span-1 rounded-2xl bg-white/5 p-8 flex items-center justify-center"><h4 className="text-2xl font-oswald font-black uppercase text-white/10 italic">Shortlists</h4></div>
    <div className="col-span-1 row-span-1 rounded-2xl bg-white/5 p-8 flex items-center justify-center"><h4 className="text-2xl font-oswald font-black uppercase text-white/10 italic">Capacity Heatmap</h4></div>
  </div>
);

export const Slide13 = () => (
  <SlideWrapper centered>
    <Headline>THE MARKET OPPORTUNITY</Headline>
    <SubHeadline className="mb-24">The global VFX industry is projected to exceed 40 billion dollars by 2030.</SubHeadline>
    <div className="grid grid-cols-3 gap-16 w-full max-w-6xl">
       <div className="p-12 bg-white/5 rounded-3xl border border-white/10">
          <div className="text-6xl font-oswald font-black text-mota-pink mb-4">2,000+</div>
          <div className="text-sm font-black uppercase tracking-widest text-gray-500">Creative Partners Globally</div>
       </div>
       <div className="p-12 bg-white/5 rounded-3xl border border-white/10">
          <div className="text-6xl font-oswald font-black text-emerald-500 mb-4">100k+</div>
          <div className="text-sm font-black uppercase tracking-widest text-gray-500">VFX Crew Professional Base</div>
       </div>
       <div className="p-12 bg-white/5 rounded-3xl border border-white/10">
          <div className="text-6xl font-oswald font-black text-blue-500 mb-4">1000s</div>
          <div className="text-sm font-black uppercase tracking-widest text-gray-500">Active Production Entities</div>
       </div>
    </div>
    <p className="mt-16 text-gray-600 font-bold uppercase tracking-widest text-xs">Inefficiencies cost the industry millions annually</p>
  </SlideWrapper>
);

export const Slide14 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-2 gap-24 items-center">
      <div className="space-y-8">
        <Headline>COMPETITION</Headline>
        <p className="text-xl text-gray-400">Most existing tools solve isolated problems.</p>
        <p className="text-xl text-gray-400">Filmmakers, vendors, and crew are forced to stitch together disconnected solutions for hiring, visibility, and planning.</p>
        <div className="p-8 bg-mota-pink rounded-3xl text-black font-black uppercase text-xl italic tracking-tighter">
          Mota connects the entire ecosystem through one operating layer.
        </div>
      </div>
      <div className="flex flex-col items-center gap-12">
         <div className="grid grid-cols-3 gap-4 opacity-30">
            <div className="w-20 h-20 rounded bg-white/20"></div><div className="w-20 h-20 rounded bg-white/20"></div><div className="w-20 h-20 rounded bg-white/20"></div>
            <div className="w-20 h-20 rounded bg-white/20"></div><div className="w-20 h-20 rounded bg-white/20"></div><div className="w-20 h-20 rounded bg-white/20"></div>
         </div>
         <div className="text-gray-500 font-black uppercase text-xs">Fragmented Isolated Tools</div>
         <div className="w-1 h-12 bg-white/10"></div>
         <div className="w-64 h-24 bg-mota-pink rounded-full flex items-center justify-center text-black font-black uppercase tracking-widest">MOTA SYSTEM</div>
      </div>
    </div>
  </SlideWrapper>
);

export const Slide15 = () => (
  <SlideWrapper>
    <Headline>THE ROADMAP</Headline>
    <div className="mt-24 relative">
       <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2"></div>
       <div className="grid grid-cols-4 gap-8 relative">
          {[
            { phase: 'Phase 1', title: 'Hands-on Execution', desc: 'Early platform foundations. Active today.' },
            { phase: 'Phase 2', title: 'Expanded Profiles', desc: 'Slate visibility and partner discovery tools.' },
            { phase: 'Phase 3', title: 'Marketplace', desc: 'Automated workflows and full functionality.' },
            { phase: 'Phase 4+', title: 'Industry OS', desc: 'Standard operating system and enterprise integrations.' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
               <div className={`w-8 h-8 rounded-full ${i === 0 ? 'bg-mota-pink' : 'bg-white/10'} mb-8 z-10 border-4 border-black`}></div>
               <div className="text-mota-pink font-black uppercase text-[10px] tracking-widest mb-2">{item.phase}</div>
               <h3 className="text-white font-oswald font-bold uppercase mb-4">{item.title}</h3>
               <p className="text-gray-500 text-sm max-w-[200px]">{item.desc}</p>
            </div>
          ))}
       </div>
    </div>
  </SlideWrapper>
);

export const Slide16 = () => (
  <SlideWrapper>
    <Headline>REVENUE MODEL</Headline>
    <div className="grid grid-cols-2 gap-16 mt-12">
       <div className="space-y-8">
          <div className="flex items-center gap-4">
             <div className="px-4 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase text-white tracking-widest">Current</div>
          </div>
          <div className="space-y-6">
             <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                <h4 className="text-white font-oswald font-bold text-2xl uppercase mb-2">Creative Partners</h4>
                <p className="text-gray-500 text-sm mb-4">Subscription-style representation</p>
                <div className="text-3xl font-oswald font-bold text-mota-pink">$5,000 / mo</div>
             </div>
             <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                <h4 className="text-white font-oswald font-bold text-2xl uppercase mb-2">Recruitment Services</h4>
                <p className="text-gray-500 text-sm mb-4">Hands-on staffing support</p>
                <div className="text-3xl font-oswald font-bold text-mota-pink">$30,000 / mo total</div>
             </div>
          </div>
       </div>
       <div className="space-y-8">
          <div className="flex items-center gap-4">
             <div className="px-4 py-1 bg-mota-pink/20 rounded-full text-[10px] font-black uppercase text-mota-pink tracking-widest">Future Platform (Post July 2026)</div>
          </div>
          <div className="space-y-4 text-xl text-white/80">
             <div className="flex items-center gap-4"><Zap size={20} className="text-mota-pink" /> Recruitment placement fees</div>
             <div className="flex items-center gap-4"><Zap size={20} className="text-mota-pink" /> Industry insight Partner tools</div>
             <div className="flex items-center gap-4"><Zap size={20} className="text-mota-pink" /> Workflow & operational subscriptions</div>
          </div>
       </div>
    </div>
  </SlideWrapper>
);

export const Slide17 = () => (
  <SlideWrapper>
    <Headline>CURRENT REVENUE AND MOMENTUM</Headline>
    <div className="grid grid-cols-12 gap-16 items-center">
       <div className="col-span-7 space-y-8 text-xl text-gray-400">
          <p>Mota is generating revenue today through Phase 1 services.</p>
          <div className="space-y-4">
             <div className="text-white font-bold">Creative Partner Revenue</div>
             <p>5,000 dollars per month per partner. Initial cohort in place and growing.</p>
          </div>
          <div className="space-y-4">
             <div className="text-white font-bold">Hands-On Recruitment Services</div>
             <p>Approximately 30,000 dollars per month total.</p>
          </div>
          <p className="italic">"This validates real demand before platform monetization begins."</p>
       </div>
       <div className="col-span-5 space-y-6">
          <div className="p-12 bg-white/5 rounded-3xl border-l-8 border-mota-pink">
             <div className="text-sm font-black text-gray-500 uppercase mb-2">Annualized Run Rate</div>
             <div className="text-6xl font-oswald font-black text-white">$420k</div>
          </div>
       </div>
    </div>
  </SlideWrapper>
);

export const Slide18 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-12 gap-16 items-center">
       <div className="col-span-6 space-y-8">
          <Headline>YEAR ONE OUTLOOK</Headline>
          <p className="text-xl text-gray-500">Growth is driven by expanding the Creative Partner base while maintaining hands-on service quality.</p>
          <div className="space-y-4 text-gray-400">
             <div className="flex justify-between border-b border-white/5 pb-2"><span>Target Creative Partners</span><span className="text-white font-bold">20 - 25</span></div>
             <div className="flex justify-between border-b border-white/5 pb-2"><span>Subscription Revenue</span><span className="text-white font-bold">800k - 1M</span></div>
             <div className="flex justify-between border-b border-white/5 pb-2"><span>Recruitment Services</span><span className="text-white font-bold">360k</span></div>
             <div className="flex justify-between border-b border-white/5 pb-2"><span>Platform Beta (2026)</span><span className="text-white font-bold">150k</span></div>
          </div>
       </div>
       <div className="col-span-6 p-12 bg-mota-pink rounded-[4rem] text-black">
          <h4 className="text-sm font-black uppercase mb-4">Total Projected Year One</h4>
          <div className="text-8xl font-oswald font-black italic tracking-tighter">$1M - $1.5M</div>
          <div className="mt-8 pt-8 border-t border-black/10 flex items-center gap-4">
             <TrendingUp size={32} />
             <span className="font-bold uppercase text-xs tracking-widest">Validated Growth Path</span>
          </div>
       </div>
    </div>
  </SlideWrapper>
);

export const Slide19 = () => (
  <SlideWrapper centered>
    <Headline className="text-mota-pink">THE RAISE</Headline>
    <div className="text-8xl font-oswald font-black text-white italic tracking-tighter mb-4">$2,000,000</div>
    <div className="text-xl font-black uppercase tracking-[0.5em] text-gray-500 mb-16">For 30% Equity</div>
    
    <div className="grid grid-cols-12 gap-16 w-full max-w-6xl text-left">
       <div className="col-span-4 flex flex-col items-center gap-4 p-8 bg-white/5 rounded-3xl text-center">
          <div className="text-4xl font-oswald font-bold text-white">$6.7M</div>
          <div className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Post-Money Valuation</div>
       </div>
       <div className="col-span-8 grid grid-cols-2 gap-8">
          {[
            'Revenue is already active',
            'Path to 1.5M+ Annual ARR',
            'Service model reduces risk',
            'Founders are market-embedded',
          ].map((bullet, i) => (
            <div key={i} className="flex items-center gap-4 text-sm font-bold text-white/80 uppercase tracking-wide">
               <ShieldCheck className="text-mota-pink shrink-0" size={16} /> {bullet}
            </div>
          ))}
       </div>
    </div>
  </SlideWrapper>
);

export const Slide20 = () => (
  <SlideWrapper>
    <Headline>THE TEAM</Headline>
    <div className="grid grid-cols-3 gap-12 mt-12">
       {[
         { name: 'Kurt Maclachlan', role: 'Co-Founder', bio: 'VFX entrepreneur and founder of Motus VFX, one of the most recognized recruitment firms in the industry. Expertise in workforce strategy.' },
         { name: 'Eric Kohler', role: 'Co-Founder', bio: 'VFX executive and strategist with strong industry relationships and a clear vision for building and scaling Mota.' },
         { name: 'Shauna Bryan', role: 'Co-Founder', bio: 'VFX executive and producer with leadership experience at global facilities. Direct relationships with Filmmakers.' },
       ].map((member, i) => (
         <div key={i} className="space-y-6">
            <div className="aspect-square bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 grayscale hover:grayscale-0 transition-all cursor-pointer">
               <Users size={64} className="text-white/20" />
            </div>
            <div>
               <h3 className="text-2xl font-oswald font-bold uppercase text-white leading-tight">{member.name}</h3>
               <div className="text-mota-pink text-xs font-black uppercase tracking-widest mt-1 mb-4">{member.role}</div>
               <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
            </div>
         </div>
       ))}
    </div>
  </SlideWrapper>
);

export const Slide21 = () => (
  <SlideWrapper>
    <div className="grid grid-cols-2 gap-24 items-center">
      <div className="space-y-8">
        <Headline>STRATEGIC PARTNERSHIP</Headline>
        <div className="space-y-2">
           <h3 className="text-4xl font-oswald font-bold text-white">JOSEPH BELL</h3>
           <p className="text-mota-pink font-black uppercase tracking-widest">The VFX World Atlas</p>
        </div>
        <p className="text-xl text-gray-400">A foundational dataset and platform accelerating Mota’s industry intelligence and global insight.</p>
      </div>
      <div className="aspect-square bg-white/5 rounded-[4rem] flex items-center justify-center p-24 border border-white/10">
         <Globe size={160} className="text-mota-pink opacity-20" />
         <div className="absolute font-oswald font-black uppercase italic text-3xl tracking-widest">VFX WORLD ATLAS</div>
      </div>
    </div>
  </SlideWrapper>
);

export const Slide22 = () => (
  <SlideWrapper centered>
    <Headline className="text-mota-pink text-3xl">A COLLECTIVE VISION</Headline>
    <div className="max-w-4xl mx-auto space-y-12">
       <p className="text-7xl font-oswald font-black uppercase tracking-tighter italic text-white leading-none">Mota is more than a platform.</p>
       <p className="text-2xl text-gray-500 leading-relaxed">It is a working system designed to bring clarity, stability, and opportunity back to the VFX industry.</p>
    </div>
  </SlideWrapper>
);

export const Slide23 = () => (
  <div className="w-full h-full flex flex-col items-center justify-center bg-[#0f1115] relative">
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
    <div className="text-center z-10 space-y-8">
      <h1 className="text-8xl font-oswald font-black uppercase tracking-tighter italic text-white">LET’S CREATE TOGETHER</h1>
      <div className="flex items-center justify-center gap-12 pt-12">
         <span className="text-[10px] font-black uppercase tracking-[0.5em] text-mota-pink">mota.io</span>
         <span className="w-12 h-px bg-white/20"></span>
         <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">vfx ecosystem</span>
      </div>
    </div>
  </div>
);
