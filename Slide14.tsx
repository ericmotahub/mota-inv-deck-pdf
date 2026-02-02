
import React from 'react';
import { SlideWrapper, Headline } from './SlideComponents';

const TableHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <th className="px-4 py-6 text-[11px] font-black text-white/40 uppercase tracking-[0.2em] text-center border-r border-white/5 last:border-0 leading-tight bg-white/[0.02]">
    {children}
  </th>
);

const TableCell: React.FC<{ isCheck?: boolean; isMota?: boolean }> = ({ isCheck = false, isMota = false }) => (
  <td className={`px-4 py-6 text-center border-r border-white/5 last:border-0`}>
    {isCheck ? (
      <span className={`text-2xl font-black ${isMota ? 'text-black' : 'text-mota-pink/60'}`}>X</span>
    ) : null}
  </td>
);

export const Slide14 = () => {
  const platforms = [
    { 
      name: 'MOTA', 
      features: [true, true, true, true, true], 
      isMota: true 
    },
    { 
      name: 'Open Bid', 
      features: [true, false, false, false, false] 
    },
    { 
      name: 'Hired', 
      features: [false, false, false, true, false] 
    },
    { 
      name: 'LinkedIn', 
      features: [false, false, false, false, true] 
    },
    { 
      name: 'ProdPro / IMDb', 
      features: [false, true, true, false, false] 
    },
    { 
      name: 'Shotgrid', 
      features: [false, false, false, true, false] 
    },
  ];

  return (
    <SlideWrapper className="bg-[#0f1115] p-24 flex flex-col justify-center">
      <div className="max-w-7xl w-full mx-auto">
        {/* Title Section */}
        <div className="mb-16 text-left relative">
          <div className="absolute -left-12 top-0 bottom-0 w-1 bg-mota-pink/20 rounded-full" />
          <h4 className="text-mota-pink font-black uppercase tracking-[0.4em] text-xs mb-4">Market Analysis</h4>
          <Headline className="mb-4">COMPETITION</Headline>
          <p className="text-xl text-gray-500 font-medium max-w-4xl leading-relaxed">
            Existing solutions address fragments of the problem but fail to offer an integrated ecosystem.
          </p>
        </div>

        {/* Competition Table Container */}
        <div className="w-full overflow-hidden rounded-[2.5rem] border border-white/5 bg-white/[0.01] shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-10 py-6 text-left text-[12px] font-black text-white/60 uppercase tracking-[0.2em] border-r border-white/5 bg-white/[0.02]">Platform</th>
                <TableHeader>Bidding<br/>Tools</TableHeader>
                <TableHeader>Studio<br/>Directories</TableHeader>
                <TableHeader>Production<br/>Slates</TableHeader>
                <TableHeader>Crew<br/>Management</TableHeader>
                <TableHeader>Industry<br/>Connection</TableHeader>
              </tr>
            </thead>
            <tbody>
              {platforms.map((platform, index) => {
                const isEven = index % 2 === 0;
                let bgColor = isEven ? 'bg-white/[0.02]' : 'bg-transparent';
                if (platform.isMota) bgColor = 'bg-mota-pink shadow-[0_0_40px_rgba(255,139,139,0.2)]';

                return (
                  <tr 
                    key={platform.name} 
                    className={`${bgColor} transition-all duration-300 border-b border-white/5 last:border-0 relative`}
                  >
                    <td className={`px-10 py-6 text-[15px] font-black tracking-tight border-r border-white/5 ${platform.isMota ? 'text-black' : 'text-white/80'}`}>
                      {platform.name}
                      {platform.isMota && <span className="ml-3 text-[8px] px-2 py-0.5 bg-black/10 rounded-full">SYSTEM</span>}
                    </td>
                    {platform.features.map((f, i) => (
                      <TableCell key={i} isCheck={f} isMota={platform.isMota} />
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Footnote matching deck aesthetic */}
        <div className="mt-16 flex items-center justify-between opacity-30">
          <div className="flex items-center gap-4">
             <div className="h-px w-12 bg-white"></div>
             <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white">Competitive Landscape Analysis v2.0</span>
          </div>
          <div className="flex gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-white" />
             <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
             <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
};
