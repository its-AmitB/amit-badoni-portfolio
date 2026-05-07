import { academicData } from '../data';
import { GraduationCap } from 'lucide-react';

export default function Academics() {
  return (
    <section id="academics" className="py-24 px-6 max-w-6xl mx-auto w-full border-t border-zinc-800/50">
      <div className="flex items-center space-x-3 mb-12">
        <GraduationCap className="w-8 h-8 text-emerald-400" />
        <h2 className="text-3xl font-light tracking-tight text-white">01. Academic Log</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {academicData.map((edu) => (
          <div key={edu.id} 
               className={`p-6 rounded-sm border transition-colors flex flex-col justify-between ${
                 edu.highlight 
                  ? 'bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-500/50 hover:bg-emerald-950/30' 
                  : 'bg-zinc-900/30 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50'
               }`}>
            <div>
              <div className="font-mono text-xs text-zinc-500 mb-4 uppercase tracking-wider">{edu.duration}</div>
              <h3 className="text-lg font-medium text-zinc-100 mb-2 leading-tight">{edu.degree}</h3>
              <p className="text-sm text-zinc-400 mb-6">{edu.institution}</p>
            </div>
            
            <div className={`mt-auto font-mono text-sm inline-flex ${edu.highlight ? 'text-emerald-400 font-semibold' : 'text-zinc-300'}`}>
              [ {edu.score} ]
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
