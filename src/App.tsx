import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AchievementToast } from './components/AchievementToast';
import { EntryScreen } from './components/EntryScreen';
import { Hero } from './components/Hero';
import { Dossier } from './components/Dossier';
import { Loadout } from './components/Loadout';
import { Missions } from './components/Missions';
import { OffDuty } from './components/OffDuty';
import { Comms } from './components/Comms';
import { useSecretCode } from './hooks/useSecretCode';
import { useGameStore } from './store';
import { audio } from './utils/audioEngine';
import { useEffect } from 'react';
import { TerminalPopup } from './components/TerminalPopup';
import { NightVisionOverlay } from './components/NightVisionOverlay';
import { SpacetimeRipple } from './components/SpacetimeRipple';
import { AmbientParticles } from './components/AmbientParticles';
import { MatrixRain } from './components/MatrixRain';

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const unlockAchievement = useGameStore(state => state.unlockAchievement);
  const theme = useGameStore(state => state.theme);
  const activeView = useGameStore(state => state.activeView);

  useSecretCode(() => {
    setIsTerminalOpen(true);
    unlockAchievement('terminal_hacker');
  });

  useEffect(() => {
    if (hasEntered) {
      const handleMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
          audio.playHover();
        }
      };

      window.addEventListener('mouseover', handleMouseOver);

      return () => {
        window.removeEventListener('mouseover', handleMouseOver);
      };
    }
  }, [hasEntered]);

  // Sync theme with body class to fix global CSS cursor overrides and global filters
  useEffect(() => {
    // Clean up all themes first
    document.body.classList.remove('night-vision', 'thermal-vision', 'matrix-vision');
    
    if (theme === 'night_vision') {
      document.body.classList.add('night-vision');
    } else if (theme === 'thermal') {
      document.body.classList.add('thermal-vision');
    } else if (theme === 'matrix') {
      document.body.classList.add('matrix-vision');
    }
  }, [theme]);

  // Track scrolling state for custom scrollbar
  useEffect(() => {
    let scrollTimeout: number;

    const handleScroll = () => {
      document.documentElement.classList.add('is-scrolling');
      document.body.classList.add('is-scrolling');
      clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        document.documentElement.classList.remove('is-scrolling');
        document.body.classList.remove('is-scrolling');
      }, 400); // 400ms after scroll stops, revert to gray
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
      document.documentElement.classList.remove('is-scrolling');
      document.body.classList.remove('is-scrolling');
    };
  }, []);

  // Scroll to top when switching views in multi-page mode
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeView]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-amber-500/30 selection:text-amber-100">
      {!hasEntered && <EntryScreen onEnter={() => setHasEntered(true)} />}
      
      {hasEntered && (
        <>
          {theme !== 'matrix' && <AmbientParticles />}
          <MatrixRain />
          <Header />
          <main className="flex-1 flex flex-col gap-24 py-12 px-4 max-w-7xl mx-auto w-full relative z-10">
            {activeView === 'hero' && <Hero />}
            {activeView === 'profile' && <Dossier />}
            {activeView === 'loadout' && <Loadout />}
            {activeView === 'missions' && <Missions />}
            {activeView === 'offduty' && <OffDuty />}
            {activeView === 'comms' && <Comms />}
          </main>
          <Footer />
          <AchievementToast />
          <TerminalPopup isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
          <NightVisionOverlay />
          <SpacetimeRipple />
        </>
      )}
    </div>
  );
}

export default App;
