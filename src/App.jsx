import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Academics from './components/Academics';
import CoreSubjects from './components/CoreSubjects';
import CodingProfiles from './components/CodingProfiles';
import ProjectsExperience from './components/ProjectsExperience';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />
      
      <main className="flex flex-col">
        <Hero />
        <Academics />
        <CoreSubjects />
        <CodingProfiles />
        <ProjectsExperience />
        <Contact />
      </main>
    </div>
  );
}
