import { heroData } from '../data';
import { Github, Linkedin, Terminal, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="pt-40 pb-24 px-6 max-w-6xl mx-auto w-full flex flex-col justify-center min-h-[80vh]">
      <div className="space-y-8">
        <div className="inline-flex items-center space-x-2 bg-emerald-400/10 text-emerald-400 px-3 py-1.5 rounded-sm text-xs font-mono border border-emerald-400/20">
          <Terminal className="w-4 h-4" />
          <span>SYSTEM_STATUS // Available for opportunities</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-sans font-light tracking-tighter text-white">
          {heroData.name}<span className="text-emerald-400">.</span>
        </h1>
        
        <div className="flex border-l-2 border-zinc-800 pl-6 py-2">
          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl font-light leading-relaxed">
            {heroData.headline}
          </p>
        </div>
        
        <div className="pt-8 flex flex-wrap gap-4 font-mono text-sm">
          <a href={heroData.github} target="_blank" rel="noopener noreferrer" 
             className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-950 px-6 py-3 rounded-sm font-medium hover:bg-zinc-300 transition-colors group">
            <Github className="w-5 h-5" />
            <span>GitHub Profile</span>
            <ChevronRight className="w-4 h-4 opacity-50 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
          </a>
          <a href={heroData.linkedin} target="_blank" rel="noopener noreferrer" 
             className="inline-flex items-center space-x-2 bg-zinc-900 border border-zinc-700 text-zinc-300 px-6 py-3 rounded-sm font-medium hover:border-zinc-500 hover:text-white transition-colors group">
            <Linkedin className="w-5 h-5" />
            <span>LinkedIn Network</span>
            <ChevronRight className="w-4 h-4 opacity-50 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
          </a>
        </div>
      </div>
    </section>
  );
}
