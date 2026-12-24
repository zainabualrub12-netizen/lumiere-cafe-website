import { useEffect, useState } from 'react';
import { EntranceOverlay } from '@/components/Entrance';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/pages/Hero';
import { MemoryRoom } from '@/pages/MemoryRoom';
import { FutureRoom } from '@/pages/FutureRoom';
import { MysteryRoom } from '@/pages/MysteryRoom';
import { DreamRoom } from '@/pages/DreamRoom';
import { SecretWall } from '@/pages/SecretWall';
import { AboutMuseum } from '@/pages/AboutMuseum';

export type RoomId =
  | 'memory'
  | 'future'
  | 'mystery'
  | 'dream'
  | 'wall'
  | 'about';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [active, setActive] = useState<RoomId>('memory');

  useEffect(() => {
    if (!entered) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id as RoomId);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [entered]);

  return (
    <div className="relative min-h-screen bg-night-950">
      {!entered && <EntranceOverlay onEnter={() => setEntered(true)} />}

      <div
        className={`transition-opacity duration-1000 ${
          entered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Navbar active={active} onNavigate={() => {}} />

        <main>
          <Hero onNavigate={setActive} />
          <MemoryRoom />
          <FutureRoom />
          <MysteryRoom />
          <DreamRoom />
          <SecretWall />
          <AboutMuseum />
        </main>

        <footer className="border-t border-champagne-500/10 py-12 text-center">
          <p className="font-display text-xl italic text-mist/60">
            The Midnight Museum
          </p>
          <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-mist/40">
            Open only after dark · Until dawn · Admission is a memory
          </p>
        </footer>
      </div>
    </div>
  );
}
