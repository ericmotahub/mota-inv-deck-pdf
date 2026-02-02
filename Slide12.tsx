
import React from 'react';
import { SlideWrapper } from './SlideComponents';

// Use React.FC to correctly handle children in JSX and avoid "missing property" errors
const TableHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <th className="px-4 py-4 text-[13px] font-black text-[#2a2d34] uppercase tracking-tight text-center border-r border-white/20 last:border-0 leading-tight">
    {children}
  </th>
);

// Use React.FC to allow the standard "key" prop to be passed in JSX without explicit definition in the custom prop interface
const TableCell: React.FC<{ children?: React.ReactNode; isCheck?: boolean; isHighlighted?: boolean }> = ({ children, isCheck = false, isHighlighted = false }) => (
  <td className={`px-4 py-4 text-[13px] text-center border-r border-black/5 last:border-0 font-bold ${isHighlighted ? 'text-mota-pink' : 'text-gray-500'}`}>
    {isCheck ? (
      <span className={`text-xl font-black ${isHighlighted ? 'text-[#FF8B8B]' : 'text-gray-400 opacity-60'}`}>X</span>
    ) : (
      children
    )}
  </td>
);

export const Slide12 = () => {
  const platforms = [
    { name: 'MOTA', features: [true, true, true, true, true], highlighted: true },
    { name: 'Open Bid', features: [true, false, false, false, false] },
    { name: 'Hired', features: [false, false, false, true, false] },
    { name: 'LinkedIn', features: [false, false, false, false, true] },
    { name: 'ProdPro / IMDb', features: [false, true, true, false, false] },
    { name: 'Shotgrid', features: [false, false, false, true, false] },
  ];

  return (
    <SlideWrapper className="bg-[#f8f9fa] p-24 flex flex-col justify-center">
      <div className="max-w-7xl w-full mx-auto">
        {/* Title Section */}
        <div className="mb-12 text-left">
          <h2 className="text-7xl font-oswald font-black text-[#1a1c23] uppercase tracking-tighter mb-4">
            COMPETITION
          </h2>
          <p className="text-xl text-[#6c757d] font-medium max-w-4xl">
            Existing solutions address fragments of the problem but fail to offer an integrated ecosystem.
          </p>
        </div>

        {/* Competition Table */}
        <div className="w-full overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-black/5">
          <table className="w-full border-collapse bg-white">
            <thead>
              <tr className="bg-[#e9ecef]">
                <th className="px-8 py-4 text-left text-[14px] font-black text-[#2a2d34] uppercase tracking-tight border-r border-white/20">Platform</th>
                <TableHeader>Bidding Tools</TableHeader>
                <TableHeader>Studio Directories</TableHeader>
                <TableHeader>Production Slates</TableHeader>
                <TableHeader>Crew Management</TableHeader>
                <TableHeader>Industry Connection</TableHeader>
              </tr>
            </thead>
            <tbody>
              {platforms.map((platform, index) => (
                <tr 
                  key={platform.name} 
                  className={`
                    ${platform.highlighted ? 'bg-[#fff5f5]' : (index % 2 === 0 ? 'bg-white' : 'bg-[#e9edfa]')}
                    transition-colors hover:brightness-[0.98]
                  `}
                >
                  <td className={`px-8 py-5 text-[14px] font-black tracking-tight border-r border-black/5 ${platform.highlighted ? 'text-[#FF8B8B]' : 'text-[#495057]'}`}>
                    {platform.name}
                  </td>
                  {platform.features.map((f, i) => (
                    <TableCell key={i} isCheck={f} isHighlighted={platform.highlighted} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Footnote matching deck aesthetic */}
        <div className="mt-12 flex items-center gap-4 opacity-30">
           <div className="h-px w-12 bg-black"></div>
           <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black">Competitive Landscape Analysis v1.0</span>
        </div>
      </div>
    </SlideWrapper>
  );
};
