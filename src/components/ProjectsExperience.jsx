import { projectsExperienceData } from '../data';
import { TerminalSquare } from 'lucide-react';

export default function ProjectsExperience() {
  return (
    <section id="projects-experience" className="py-24 px-6 max-w-6xl mx-auto w-full border-t border-zinc-800/50">
      <div className="flex items-center space-x-3 mb-12">
        <TerminalSquare className="w-8 h-8 text-emerald-400" />
        <h2 className="text-3xl font-light tracking-tight text-white">04. Action Output</h2>
      </div>
      
      <div className="space-y-6">
        {projectsExperienceData.map((item) => (
          <div key={item.id} className="group relative border border-zinc-800 bg-zinc-950 p-8 hover:bg-zinc-900 transition-colors">
            {/* Decorative Side Dash */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-zinc-800 group-hover:bg-emerald-400 transition-colors"></div>
            
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div className="flex-1">
                <span className="inline-block font-mono text-xs font-bold text-zinc-500 tracking-widest uppercase mb-3 px-2 py-1 bg-zinc-900 border border-zinc-800/80 rounded-sm">
                  {item.type}
                </span>
                <h3 className="text-2xl font-light text-zinc-100 mb-2">{item.title}</h3>
                <p className="font-mono text-sm text-emerald-400/80 mb-4">{item.entity}</p>
                <p className="text-zinc-400 max-w-2xl leading-relaxed">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
