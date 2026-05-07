import { Code2 } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#hero" className="flex items-center space-x-2 font-mono text-xl font-bold tracking-tight text-zinc-50 group">
          <Code2 className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
          <span>Amit<span className="text-emerald-400">.</span>dev</span>
        </a>
        <ul className="hidden md:flex space-x-8 text-sm font-mono tracking-wide">
          <li><a href="#academics" className="text-zinc-400 hover:text-emerald-400 transition-colors">01.Academics</a></li>
          <li><a href="#core-subjects" className="text-zinc-400 hover:text-emerald-400 transition-colors">02.Skills</a></li>
          <li><a href="#coding-profiles" className="text-zinc-400 hover:text-emerald-400 transition-colors">03.Profiles</a></li>
          <li><a href="#projects-experience" className="text-zinc-400 hover:text-emerald-400 transition-colors">04.Experience</a></li>
          <li><a href="#contact" className="text-zinc-400 hover:text-emerald-400 transition-colors">05.Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
