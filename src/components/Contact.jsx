import { contactData } from '../data';
import { Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 max-w-6xl mx-auto w-full border-t border-zinc-800/50">
      <div className="flex flex-col items-center max-w-3xl mx-auto text-center">
        <h2 className="text-6xl md:text-8xl font-sans font-light tracking-tighter text-white mb-6">
          let's talk<span className="text-emerald-400">.</span>
        </h2>
        
        <p className="text-xl text-zinc-400 font-light mb-12">
          I'm always open to discussing new opportunities or talking about code.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-6 font-mono text-sm mb-12 p-6 bg-zinc-900 border border-zinc-800 w-full justify-center">
          <div className="flex flex-col items-center">
            <span className="text-zinc-500 mb-1">EMAIL_ENDPOINT</span>
            <span className="text-zinc-200">{contactData.email}</span>
          </div>
          <div className="hidden sm:block w-px h-10 bg-zinc-800"></div>
          <div className="flex flex-col items-center">
            <span className="text-zinc-500 mb-1">PHONE_AUTH</span>
            <span className="text-zinc-200">{contactData.phone}</span>
          </div>
        </div>

        <a href={`mailto:${contactData.email}`} 
           className="inline-flex items-center space-x-3 bg-emerald-400 text-zinc-950 px-8 py-4 rounded-sm font-bold text-lg hover:bg-emerald-300 transition-colors uppercase tracking-widest hover:-translate-y-1 transform duration-200">
          <Mail className="w-5 h-5" />
          <span>Initialize Contact</span>
        </a>
      </div>
      
      <div className="mt-40 text-center font-mono text-xs text-zinc-600 border-t border-zinc-900 pt-8">
        <p>© {new Date().getFullYear()} Amit.dev // All systems operational.</p>
      </div>
    </section>
  );
}
