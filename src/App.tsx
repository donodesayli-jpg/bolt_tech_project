import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Schedule from './components/Schedule';
import Competitions from './components/Competitions';
import Registration from './components/Registration';
import FaqContacts from './components/FaqContacts';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 80, easing: 'ease-out-cubic' });
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Schedule />
        <Competitions />
        <Registration />
        <FaqContacts />
      </main>
      <Footer />
    </div>
  );
}
