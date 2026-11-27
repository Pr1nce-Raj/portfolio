import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Target, ExternalLink, Github, Crosshair, Radio, ShieldCheck, ChevronDown } from 'lucide-react';
import { projects as projectsData } from '../data/projects';
import { useSectionTracker } from '../hooks/useSectionTracker';
import { TacticalCard } from './TacticalCard';

export const Missions: React.FC = () => {
  useSectionTracker(true, 'projects', 'missions_reviewed');

  const [activeMissionIndex, setActiveMissionIndex] = useState(0);
  const activeMission = projectsData[activeMissionIndex];
  const gridRef = useRef<HTMLDivElement>(null);

  // Radar coordinates for the 4 projects inside the circle
  const radarCoordinates = [
    { top: '28%', left: '32%', label: 'TARGET_01' }, 
    { top: '65%', left: '72%', label: 'TARGET_02' }, 
    { top: '72%', left: '28%', label: 'TARGET_03' }, 
    { top: '32%', left: '76%', label: 'TARGET_04' }  
  ];

  const handleSelectMission = (idx: number, scrollDown = false) => {
    setActiveMissionIndex(idx);
    if (scrollDown && gridRef.current) {
      gridRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section id="missions" className="py-12 bg-zinc-950 border-t border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-500 clip-angled">
              <Target className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                Campaign Logs // <span className="text-amber-500">Missions</span>
              </h2>
              <p className="text-zinc-500 font-mono text-xs mt-1 tracking-wider uppercase">
                Active Deployments & Classified Codebases [04/04 ONLINE]
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-amber-400">
              <Radio className="w-3.5 h-3.5 animate-ping text-amber-500" />
              RADAR_SYS: ONLINE
            </span>
          </div>
        </motion.div>

        {/* RADAR TARGETING CONSOLE */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* RADAR MAP INTERFACE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="w-full max-w-[380px] p-4 bg-zinc-900/60 border border-zinc-800 relative">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-3 border-b border-zinc-800/80 pb-2">
                <span className="text-amber-500 flex items-center gap-1.5 font-bold">
                  <Crosshair className="w-3.5 h-3.5" /> SATELLITE_RADAR
                </span>
                <span>SWEEP: 4.0s</span>
              </div>

              {/* Radar Circle */}
              <div className="relative aspect-square w-full bg-zinc-950 border-2 border-zinc-800 rounded-full overflow-hidden shadow-[0_0_40px_rgba(245,158,11,0.06)]">
                {/* Concentric Range Rings */}
                <div className="absolute inset-[15%] rounded-full border border-amber-500/10 pointer-events-none" />
                <div className="absolute inset-[35%] rounded-full border border-amber-500/10 pointer-events-none" />
                <div className="absolute inset-[55%] rounded-full border border-amber-500/10 pointer-events-none" />
                <div className="absolute inset-[75%] rounded-full border border-amber-500/15 bg-amber-500/5 pointer-events-none" />
                
                {/* Crosshairs */}
                <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-amber-500/20 pointer-events-none" />
                <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-amber-500/20 pointer-events-none" />
                
                {/* Radar Sweep Animation - pointer-events-none ensures it never blocks clicks */}
                <div 
                  className="absolute inset-0 rounded-full origin-center animate-[spin_4s_linear_infinite] pointer-events-none"
                  style={{ background: 'conic-gradient(from 0deg, transparent 0%, transparent 80%, rgba(245, 158, 11, 0.35) 100%)' }}
                />

                {/* Radar Target Pings */}
                {projectsData.map((project, idx) => {
                  const isActive = activeMissionIndex === idx;
                  const pos = radarCoordinates[idx % radarCoordinates.length];
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectMission(idx)}
                      className="absolute z-20 group transform -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2 focus:outline-none"
                      style={{ top: pos.top, left: pos.left }}
                      title={project.title}
                      aria-label={`Select mission ${project.title}`}
                    >
                      {/* Pulse Ring when Active */}
                      {isActive && (
                        <div className="absolute inset-0 rounded-full border-2 border-amber-500 animate-ping opacity-75" />
                      )}
                      
                      {/* Core Dot */}
                      <div className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                        isActive 
                          ? 'bg-amber-400 ring-4 ring-amber-500/30 scale-125 shadow-[0_0_12px_rgba(245,158,11,1)]' 
                          : 'bg-amber-500/50 hover:bg-amber-400 hover:scale-110'
                      }`} />

                      {/* Floating Target Label */}
                      <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-1.5 px-2 py-0.5 bg-zinc-950/95 border text-[10px] font-mono whitespace-nowrap transition-all duration-200 pointer-events-none z-30 ${
                        isActive 
                          ? 'border-amber-500 text-amber-400 font-bold opacity-100 scale-105' 
                          : 'border-zinc-800 text-zinc-400 opacity-80 group-hover:opacity-100 group-hover:border-zinc-600'
                      }`}>
                        {pos.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Radar Footer Info */}
              <div className="mt-3 pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>COORD: 25.59° N, 85.13° E</span>
                <span className="text-amber-500/80">CLICK PING TO INSPECT</span>
              </div>
            </div>
          </motion.div>

          {/* ACTIVE MISSION BRIEFING PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <TacticalCard className="h-full flex flex-col relative overflow-hidden bg-zinc-900 border-zinc-800">
              {/* Scanline overlay */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-[0.02]" 
                style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 2px, #fff 3px)' }} 
              />
              
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
              
              {/* Target Selector Buttons */}
              <div className="mb-6 pb-4 border-b border-zinc-800">
                <div className="text-[10px] font-mono uppercase text-zinc-500 tracking-widest mb-2 flex items-center justify-between">
                  <span>SELECT TARGET FREQUENCY</span>
                  <span className="text-amber-500 font-bold">TARGET 0{activeMissionIndex + 1} OF 04</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {projectsData.map((project, idx) => {
                    const isSelected = activeMissionIndex === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectMission(idx)}
                        className={`px-3 py-2 text-left font-mono text-xs transition-all clip-angled border ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-500 text-amber-400 font-bold shadow-[0_0_15px_rgba(245,158,11,0.15)]'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                        }`}
                      >
                        <div className="text-[9px] text-zinc-500">TARGET 0{idx + 1}</div>
                        <div className="truncate font-sans font-bold">{project.emoji} {project.title.split(' ')[0]}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Briefing Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6 relative z-10">
                <div>
                  <div className="text-amber-500 font-mono text-xs font-bold mb-2 flex items-center gap-2 tracking-widest">
                    <Crosshair className="w-3.5 h-3.5 animate-pulse" />
                    TACTICAL INTEL // TARGET_0{activeMissionIndex + 1}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl drop-shadow-md">{activeMission.emoji}</span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wide leading-tight">
                      {activeMission.title}
                    </h3>
                  </div>
                </div>
                
                <span className={`self-start text-[10px] font-mono font-bold px-2.5 py-1 uppercase border tracking-wider whitespace-nowrap ${
                  activeMission.status === 'ACCOMPLISHED' 
                    ? 'bg-amber-500/10 border-amber-500/50 text-amber-400' 
                    : 'bg-zinc-800/80 border-zinc-700 text-zinc-300'
                }`}>
                  {activeMission.status === 'ACCOMPLISHED' ? 'MISSION ACCOMPLISHED' : 'IN PROGRESS'}
                </span>
              </div>

              {/* Description Intel */}
              <div className="mb-6 relative z-10 bg-zinc-950/70 border border-zinc-800/80 p-4">
                <div className="text-[10px] font-mono text-amber-500/80 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-amber-500" /> [DECRYPTED INTEL SUMMARY]
                </div>
                <p className="text-zinc-300 font-mono text-sm leading-relaxed">
                  {activeMission.description}
                </p>
              </div>

              {/* Mission Parameters (Tags) */}
              <div className="mb-6 relative z-10">
                <h4 className="text-zinc-500 font-mono text-[11px] font-bold uppercase tracking-widest mb-2.5">
                  Mission Parameters & Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeMission.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="text-[11px] font-mono font-bold text-amber-500/90 border border-amber-500/25 px-2.5 py-1 uppercase tracking-wider bg-zinc-950"
                    >
                      [{tag}]
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-800 mt-auto relative z-10">
                <div className="flex items-center gap-4">
                  {activeMission.githubUrl && (
                    <a
                      href={activeMission.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-zinc-300 hover:text-white font-mono text-xs font-bold uppercase transition-all px-3 py-2 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 group"
                    >
                      <Github className="w-4 h-4 group-hover:scale-110 text-amber-500 transition-transform" />
                      View Source
                    </a>
                  )}
                  {activeMission.liveUrl && (
                    <a
                      href={activeMission.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-zinc-950 bg-amber-500 hover:bg-amber-400 font-mono text-xs font-bold uppercase transition-all px-4 py-2 clip-angled group shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                    >
                      <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      Deploy Target
                    </a>
                  )}
                </div>

                <button
                  onClick={() => handleSelectMission(activeMissionIndex, true)}
                  className="text-xs font-mono text-zinc-500 hover:text-amber-400 flex items-center gap-1 transition-colors"
                >
                  Jump to Registry <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
                </button>
              </div>
            </TacticalCard>
          </motion.div>
        </div>

        {/* FULL MISSION REGISTRY (All 4 Projects displayed as Cards) */}
        <div ref={gridRef} className="pt-8 border-t border-zinc-900">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                <Target className="w-5 h-5 text-amber-500" />
                Full Campaign Registry // <span className="text-zinc-500">All Operations</span>
              </h3>
              <p className="text-zinc-500 font-mono text-xs mt-1">
                ALL 4 CODEBASES FULLY CATALOGUED & INSPECTABLE
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projectsData.map((project, idx) => {
              const isSelected = activeMissionIndex === idx;
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <TacticalCard 
                    className={`h-full flex flex-col relative transition-all duration-300 ${
                      isSelected 
                        ? 'border-amber-500/80 bg-zinc-900/95 shadow-[0_0_30px_rgba(245,158,11,0.12)]' 
                        : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900'
                    }`}
                  >
                    {/* Top Status Bar */}
                    <div className={`absolute top-0 left-0 w-full h-1 transition-colors ${
                      isSelected ? 'bg-amber-500' : 'bg-zinc-800 group-hover:bg-amber-500/50'
                    }`} />

                    <div className="flex justify-between items-start mb-4 pt-1">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl p-2 bg-zinc-950 border border-zinc-800/80">{project.emoji}</span>
                        <div>
                          <div className="text-[10px] font-mono text-amber-500 font-bold tracking-wider">
                            TARGET 0{idx + 1}
                            {isSelected && <span className="ml-2 text-amber-400">[RADAR LOCKED]</span>}
                          </div>
                          <h4 className="text-xl font-black text-white uppercase tracking-wide leading-tight">
                            {project.title}
                          </h4>
                        </div>
                      </div>

                      <span className={`text-[10px] font-mono font-bold px-2 py-1 uppercase border whitespace-nowrap ${
                        project.status === 'ACCOMPLISHED' 
                          ? 'bg-amber-500/10 border-amber-500/50 text-amber-400' 
                          : 'bg-zinc-800/80 border-zinc-700 text-zinc-400'
                      }`}>
                        {project.status || 'ACCOMPLISHED'}
                      </span>
                    </div>

                    <p className="text-zinc-400 font-mono text-sm leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, i) => (
                        <span 
                          key={i} 
                          className="text-[10px] font-mono font-bold text-zinc-400 border border-zinc-800 px-2 py-1 uppercase tracking-wider bg-zinc-950"
                        >
                          [{tag}]
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-4 border-t border-zinc-800/60 mt-auto">
                      <div className="flex gap-4">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-zinc-400 hover:text-white font-mono text-xs font-bold uppercase transition-colors group"
                          >
                            <Github className="w-4 h-4 group-hover:scale-125 group-hover:text-amber-400 transition-all duration-300" />
                            Source
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-amber-500 hover:text-amber-400 font-mono text-xs font-bold uppercase transition-colors group"
                          >
                            <ExternalLink className="w-4 h-4 group-hover:scale-125 group-hover:text-amber-300 transition-all duration-300" />
                            Live Demo
                          </a>
                        )}
                      </div>

                      <button
                        onClick={() => handleSelectMission(idx)}
                        className={`text-[10px] font-mono font-bold px-2 py-1 uppercase transition-colors ${
                          isSelected
                            ? 'text-amber-400 bg-amber-500/10 border border-amber-500/40'
                            : 'text-zinc-500 hover:text-zinc-300 border border-zinc-800 bg-zinc-950'
                        }`}
                      >
                        {isSelected ? 'LOCKED ON RADAR' : 'SYNC TO RADAR'}
                      </button>
                    </div>
                  </TacticalCard>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
