import { codingData } from '../data';
import { Activity, ExternalLink } from 'lucide-react';

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="py-24 px-6 max-w-6xl mx-auto w-full border-t border-zinc-800/50">
      <div className="flex items-center space-x-3 mb-8">
        <Activity className="w-8 h-8 text-emerald-400" />
        <h2 className="text-3xl font-light tracking-tight text-white">03. Performance Metrics</h2>
      </div>
      
      <div className="bg-zinc-900/30 border-l-2 border-emerald-400 p-6 mb-12 max-w-2xl text-zinc-300">
        <span className="font-mono text-sm block mb-2 opacity-50">SUMMARY_LOG</span>
        {codingData.summary}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {codingData.profiles.map((profile) => (
          <a key={profile.id} href={profile.url} target="_blank" rel="noopener noreferrer" 
             className="group block p-6 bg-zinc-950 border border-zinc-800 hover:border-emerald-500/50 hover:bg-emerald-950/10 transition-all">
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-mono text-zinc-400 group-hover:text-zinc-200 transition-colors uppercase tracking-wider text-sm">
                {profile.platform}
              </h3>
              <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-emerald-400 transition-colors" />
            </div>
            
            <div className="font-sans text-2xl font-light text-zinc-100 mt-2 mb-1">
              {profile.rating}
            </div>
            
            <div className="h-4"> {/* Fixed height for alignment */}
              {profile.details && (
                <span className="font-mono text-xs text-emerald-400/80">
                  {profile.details}
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
