
import React from 'react';
import { Users } from 'lucide-react';
import { SlideWrapper, Headline } from './SlideComponents';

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
