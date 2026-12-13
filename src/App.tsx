import { useEffect, useState } from 'react';
import { Desktop } from './components/Desktop';
import { Dock } from './components/Dock';
import { MenuBar } from './components/MenuBar';
import { Spotlight } from './components/Spotlight';
import { WindowWrapper } from './components/WindowWrapper';
import { ContactApp } from './components/apps/ContactApp';
import { FinderApp } from './components/apps/FinderApp';
import { LeetCodeApp } from './components/apps/LeetCodeApp';
import { NotesApp } from './components/apps/NotesApp';
import { PhotoBoothApp } from './components/apps/PhotoBoothApp';
import { PhotosApp } from './components/apps/PhotosApp';
import { ResumeApp } from './components/apps/ResumeApp';
import { SafariApp } from './components/apps/SafariApp';
import { TerminalApp } from './components/apps/TerminalApp';
import { useWindowStore } from './store/useWindowStore';

export function App() {
  const theme = useWindowStore((s) => s.theme);
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <Desktop />
      <MenuBar onOpenSpotlight={() => setSpotlightOpen(true)} />

      <Spotlight
        isOpen={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
      />

      {/* Application Windows */}
      <WindowWrapper id="finder">
        <FinderApp />
      </WindowWrapper>

      <WindowWrapper id="notes">
        <NotesApp />
      </WindowWrapper>

      <WindowWrapper id="terminal">
        <TerminalApp />
      </WindowWrapper>

      <WindowWrapper id="safari">
        <SafariApp />
      </WindowWrapper>

      <WindowWrapper id="photos">
        <PhotoBoothApp />
      </WindowWrapper>

      <WindowWrapper id="gallery">
        <PhotosApp />
      </WindowWrapper>

      <WindowWrapper id="leetcode">
        <LeetCodeApp />
      </WindowWrapper>

      <WindowWrapper id="resume">
        <ResumeApp />
      </WindowWrapper>

      <WindowWrapper id="contact">
        <ContactApp />
      </WindowWrapper>

      <Dock />
    </main>
  );
}

export default App;
