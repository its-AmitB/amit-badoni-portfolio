import { coreSubjectsData } from '../data';
import { Layers } from 'lucide-react';

export default function CoreSubjects() {
  return (
    <section id="core-subjects" className="py-24 px-6 max-w-6xl mx-auto w-full border-t border-zinc-800/50">
      <div className="flex items-center space-x-3 mb-12">
        <Layers className="w-8 h-8 text-emerald-400" />
        <h2 className="text-3xl font-light tracking-tight text-white">02. Core Dependencies</h2>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {coreSubjectsData.map((subject, index) => (
          <div key={index} 
              className="font-mono text-sm bg-zinc-900 border border-zinc-800 text-zinc-300 px-4 py-2 rounded-sm hover:border-emerald-500/50 hover:text-emerald-400 transition-colors cursor-crosshair">
            {subject}
          </div>
        ))}
      </div>
    </section>
  );
}
