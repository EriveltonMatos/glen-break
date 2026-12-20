import { useState } from 'react';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import Navbar from '../components/Navbar';
import Participants from '../components/Participants';
import Prizes from '../components/Prizes';
import ReserveModal from '../components/ReserveModal';
import SelectionBar from '../components/SelectionBar';
import Videos from '../components/Videos';
import { EVENT_CONFIG, SLOTS } from '../data/breakData';
import { leafBurst } from '../lib/fx';

export default function Home() {
  const [selected, setSelected] = useState<number[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const filled = SLOTS.filter((s) => s.status !== 'available').length;
  const total = selected.length * EVENT_CONFIG.pricePerSlot;

  const toggle = (n: number, el: HTMLElement) => {
    if (!selected.includes(n)) leafBurst(el);
    setSelected((prev) => (prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n].sort((a, b) => a - b)));
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero filled={filled} total={SLOTS.length} />
        <HowItWorks />
        <Prizes />
        <Participants slots={SLOTS} selected={selected} onToggle={toggle} />
        <Videos />
      </main>
      <Footer />

      <SelectionBar
        count={selected.length}
        total={total}
        onConfirm={() => setModalOpen(true)}
        onClear={() => setSelected([])}
      />
      {modalOpen && <ReserveModal numbers={selected} onClose={() => setModalOpen(false)} />}
    </>
  );
}
