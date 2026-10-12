import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Target, ExternalLink, Github, Crosshair, ChevronRight } from 'lucide-react';
import { projects as projectsData } from '../data/projects';
import { useSectionTracker } from '../hooks/useSectionTracker';
import { TacticalCard } from './TacticalCard';
import { TypeAnimation } from 'react-type-animation';

export const Missions: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  useSectionTracker(isInView, 'projects', 'missions_reviewed');

  const [activeMissionIndex, setActiveMissionIndex] = useState(0);
  const activeMission = projectsData[activeMissionIndex];

  // Static radar coordinates for the 4 projects to ensure they look scattered 
  // (values chosen to look good within a circular container)
  const radarCoordinates = [
    { top: '25%', left: '35%' }, 
    { top: '60%', left: '75%' }, 
    { top: '70%', left: '25%' }, 
    { top: '30%', left: '80%' }  
  ];

  return (
    <section id="missions" className="py-24 bg-zinc-950 border-t border-zinc-900" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex items-center gap-4"
        >
          <Target className="w-8 h-8 text-amber-500" />
          <h2 className="text-4xl font-black text-white uppercase tracking-tight">
            Campaign Logs // <span className="text-zinc-600">Missions</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* RADAR MAP INTERFACE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-square w-full max-w-[400px] mx-auto bg-zinc-950 border-2 border-zinc-800 rounded-full overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.05)]">
              {/* Concentric Circles */}
              <div className="absolute inset-[15%] rounded-full border border-amber-500/10" />
              <div className="absolute inset-[35%] rounded-full border border-amber-500/10" />
              <div className="absolute inset-[55%] rounded-full border border-amber-500/10" />
              <div className="absolute inset-[75%] rounded-full border border-amber-500/10 bg-amber-500/5" />
              
              {/* Crosshairs */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-amber-500/20" />
              <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-amber-500/20" />
              
              {/* Radar Sweep Animation (using standard Tailwind arbitrary values for animation and conic gradient) */}
              <div 
                className="absolute inset-0 rounded-full origin-center animate-[spin_4s_linear_infinite]"
                style={{ background: 'conic-gradient(from 0deg, transparent 0%, transparent 80%, rgba(245, 158, 11, 0.4) 100%)' }}
              />

              {/* Data Pings */}
              {projectsData.map((project: any, idx: number) => {
                const isActive = activeMissionIndex === idx;
                const pos = radarCoordinates[idx % radarCoordinates.length];
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveMissionIndex(idx)}
                    className="absolute z-20 group transform -translate-x-1/2 -translate-y-1/2"
                    style={{ top: pos.top, left: pos.left }}
                    title={project.title}
                  >
                    {/* Ping Core */}
                    <div className={`w-3 h-3 rounded-full transition-all duration-300 ${isActive ? 'bg-amber-500 scale-125' : 'bg-amber-500/40 hover:bg-amber-500/80'}`} />
                    {/* Ping Ripple */}
                    {isActive && (
                      <div className="absolute inset-0 rounded-full border border-amber-500 animate-ping" />
                    )}
                    {/* Ping Label (Hover) */}
                    <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-zinc-950 border border-zinc-800 text-[10px] font-mono text-amber-500 whitespace-nowrap transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      TARGET_{idx + 1}
                    </div>
                  </button>
                );
              })}
            </div>
            
            {/* Coordinates / Status readouts around the radar */}
            <div className="absolute top-0 left-0 text-[10px] text-zinc-500 font-mono tracking-widest hidden sm:block">RADAR_SYS_ONLINE</div>
            <div className="absolute bottom-0 right-0 text-[10px] text-amber-500/50 font-mono tracking-widest hidden sm:block">SCANNING...</div>
          </motion.div>

          {/* MISSION BRIEFING PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <TacticalCard className="h-full flex flex-col relative overflow-hidden bg-zinc-900 border-zinc-800">
              {/* Scanline overlay for the briefing panel */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 2px, #fff 3px)' }} />
              
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
              
              {/* Briefing Header */}
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <div className="text-amber-500 font-mono text-xs font-bold mb-2 flex items-center gap-2 tracking-widest">
                    <Crosshair className="w-3 h-3 animate-pulse" />
                    MISSION BRIEFING // TARGET_0{activeMissionIndex + 1}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl drop-shadow-md">{activeMission.emoji}</span>
                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-wide leading-tight">
                      {activeMission.title}
                    </h3>
                  </div>
                </div>
                <span className={`text-[10px] font-mono font-bold px-2 py-1 uppercase border ${activeMission.status === 'ACCOMPLISHED' ? 'bg-amber-500/10 border-amber-500/50 text-amber-500' : 'bg-zinc-800/50 border-zinc-700 text-zinc-400'}`}>
                  {activeMission.status || 'ACCOMPLISHED'}
                </span>
              </div>

              {/* Typed Description for "Decoding" effect */}
              <div className="mb-8 min-h-[120px] relative z-10">
                <p className="text-zinc-300 font-mono text-sm leading-relaxed">
                  <TypeAnimation
                    key={activeMission.title} // Remounts and restarts typing when mission changes
                    sequence={[
                      `[DECRYPTING DATA...] \n\n${activeMission.description}`
                    ]}
                    wrapper="span"
                    speed={80}
                    cursor={true}
                    className="whitespace-pre-wrap"
                  />
                </p>
              </div>

              {/* Mission Parameters (Tags) */}
              <div className="mb-8 relative z-10">
                <h4 className="text-zinc-600 font-mono text-xs font-bold uppercase tracking-widest mb-3">Mission Parameters</h4>
                <div className="flex flex-wrap gap-2">
                  {activeMission.tags.map((tag: any, i: number) => (
                    <span 
                      key={i} 
                      className="text-[10px] font-mono font-bold text-amber-500/70 border border-amber-500/20 px-2 py-1 uppercase tracking-wider bg-zinc-950/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex gap-4 pt-4 border-t border-zinc-800/50 mt-auto relative z-10">
                {activeMission.githubUrl && (
                  <a
                    href={activeMission.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-zinc-400 hover:text-white font-mono text-xs font-bold uppercase transition-colors group"
                  >
                    <Github className="w-4 h-4 group-hover:scale-125 transition-transform" />
                    View Source
                  </a>
                )}
                {activeMission.liveUrl && (
                  <a
                    href={activeMission.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-amber-500 hover:text-amber-400 font-mono text-xs font-bold uppercase transition-colors group"
                  >
                    <ExternalLink className="w-4 h-4 group-hover:scale-125 transition-transform" />
                    Deploy Target
                  </a>
                )}
              </div>
            </TacticalCard>
          </motion.div>
        </div>
        
        {/* Mobile quick-select dots below briefing if radar is too annoying on small screens */}
        <div className="mt-8 flex justify-center gap-2 lg:hidden">
          {projectsData.map((_, idx: number) => (
            <button
              key={idx}
              onClick={() => setActiveMissionIndex(idx)}
              className={`w-12 h-1 transition-all ${activeMissionIndex === idx ? 'bg-amber-500' : 'bg-zinc-800 hover:bg-zinc-700'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
