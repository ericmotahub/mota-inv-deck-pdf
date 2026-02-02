
import React from 'react';
import { PersonnelPulseView } from './PersonnelPulseView';
import { CrewIntegratedPortalView } from './CrewIntegratedPortalView';
import { BarChart3 } from 'lucide-react';

export const SlideWrapper: React.FC<{ children: React.ReactNode; className?: string; centered?: boolean }> = ({ children, className = "", centered = false }) => (
  <div className={`w-full h-full flex flex-col p-16 md:p-24 ${centered ? 'items-center justify-center text-center' : ''} ${className}`}>
    {children}
  </div>
);

export const Headline: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <h2 className={`text-4xl md:text-6xl font-bold font-oswald uppercase tracking-tighter mb-8 ${className}`}>
    {children}
  </h2>
);

export const SubHeadline: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <p className={`text-xl md:text-2xl font-light text-white max-w-3xl leading-relaxed ${className}`}>
    {children}
  </p>
);

/**
 * Reusable Mota Logo component for brand uniformity.
 * Wordmark uses high-weight Inter font for maximum clarity as requested.
 */
export const MotaLogo: React.FC<{ className?: string; animated?: boolean; showShutter?: boolean }> = ({ className = "", animated = false, showShutter = true }) => (
  <svg viewBox="0 0 580 160" className={`h-auto fill-current text-mota-pink ${className}`} xmlns="http://www.w3.org/2000/svg">
    {showShutter && (
      <g className={animated ? "animate-[spin_60s_linear_infinite]" : ""} style={{ transformOrigin: '80px 80px' }}>
        {[
          { rotate: 0, x: 84, y: 28 },
          { rotate: 45, x: 116, y: 44 },
          { rotate: 90, x: 124, y: 84 },
          { rotate: 135, x: 108, y: 116 },
          { rotate: 180, x: 68, y: 124 },
          { rotate: 225, x: 36, y: 108 },
          { rotate: 270, x: 28, y: 68 },
          { rotate: 315, x: 44, y: 36 }
        ].map((blade, i) => (
          <rect 
            key={i}
            x={blade.x} y={blade.y} 
            width="38" height="19" 
            rx="5" 
            transform={`rotate(${blade.rotate} ${blade.x + 19} ${blade.y + 9.5})`}
          />
        ))}
      </g>
    )}
    <g transform={showShutter ? "translate(172, 115)" : "translate(0, 115)"}>
      <text 
        style={{ 
          fontFamily: "'Inter', sans-serif", 
          fontWeight: 900, 
          fontSize: '115px', 
          letterSpacing: '-0.06em' 
        }}
        fill="currentColor"
      >
        mota
      </text>
      {/* Registered Trademark symbol aligned with the top of the 'a' */}
      <g transform="translate(298, -84) scale(1.1)">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <text x="6.5" y="13.2" fontSize="9" fontWeight="900" fill="currentColor" style={{ fontFamily: 'Inter' }}>R</text>
      </g>
    </g>
  </svg>
);

export const DashboardMock: React.FC<{ type: 'partner' | 'crew' | 'filmmaker' }> = ({ type }) => {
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
