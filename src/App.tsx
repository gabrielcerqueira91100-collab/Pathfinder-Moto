/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Menu, 
  Compass, 
  Bike, 
  Map as MapIcon, 
  ChevronRight,
  Shield,
  Phone,
  Mail
} from 'lucide-react';

const Header = () => (
  <header className="fixed top-0 w-full z-50 bg-cream/95 backdrop-blur-sm border-b-2 border-coal">
    <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto h-20">
      <div className="text-2xl font-extrabold tracking-tighter text-coal uppercase italic">
        PATHFINDER MOTO
      </div>
      
      <nav className="hidden md:flex gap-8 items-center">
        {['TOURS', 'RENTALS', 'GUIDES', 'ABOUT'].map((item) => (
          <a 
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-bold text-coal uppercase hover:text-pine transition-colors relative group"
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pine transition-all group-hover:w-full" />
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button className="hidden md:block bg-pine text-cream font-bold text-sm uppercase px-6 py-3 border-2 border-coal brutal-shadow brutal-btn-hover">
          BOOK NOW
        </button>
        <button className="md:hidden text-coal">
          <Menu size={24} />
        </button>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center pt-20 border-b-2 border-dust/30 border-dashed overflow-hidden">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        alt="Expedition Background" 
        className="w-full h-full object-cover grayscale-[0.1] sepia-[0.05] contrast-[1.05]" 
        src="https://lh3.googleusercontent.com/aida/ADBb0ugQKyGDXzGEevenxInkbaZlmSg3iD3al9DL0o46ioeaPpGsNy4qE2lelsR5LBCOGPDaTulYxyQoNsOvd2-C5J7YEz3BIc3rNSYIrSPunPURqE47M1gMHpDiRRtJ6rAKaNnhSA_p2Od7R9KvKDugOAr7GQOEpUI4dYKZ5jppN_JRQ0wmYl_HkQhM-ApA33dXKLsZcgzkaKW7ynXHDHBFnqGV068477uNnpt8pOkKKGqxGrVXiBZcxY3Tmt_Z0ZbE6yzTr-ZhJVdQ9Wg"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/40 to-transparent" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 0.6 }}
        className="mt-[50px]"
      >
        <span className="inline-block font-bold text-xs tracking-widest text-cream bg-pine px-4 py-1.5 border-2 border-coal mb-6 uppercase">
          EXPÉDITION 2024
        </span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-6xl md:text-8xl font-extrabold uppercase text-coal mb-6 tracking-tight"
      >
        DOMPTEZ LES <br />
        SOMMETS
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-lg md:text-xl text-coal/80 max-w-2xl mx-auto mb-10 font-medium"
      >
        L'aventure ne s'achète pas en concession. Elle se forge sur la piste. Rejoignez nos expéditions exclusives à moto dans les massifs les plus reculés.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <button className="bg-pine text-cream font-extrabold text-lg md:text-xl uppercase px-10 py-5 border-2 border-coal brutal-shadow brutal-btn-hover inline-flex items-center gap-3">
          RÉSERVER MON AVENTURE
          <ArrowRight size={24} />
        </button>
      </motion.div>
    </div>
  </section>
);

const Features = () => {
  const cards = [
    {
      id: 'CAT-01',
      title: 'Guides Experts',
      icon: <Compass className="text-dust" />,
      desc: 'Nos ouvreurs connaissent chaque caillou. Des vétérans aguerris qui assurent votre progression sur les tracés les plus techniques.',
      color: 'bg-white'
    },
    {
      id: 'CAT-02',
      title: 'Motos de Légende',
      icon: <Bike className="text-pine" />,
      desc: 'Partez au guidon de machines préparées pour l\'extrême. Des trails robustes, révisés selon des standards militaires.',
      color: 'bg-beige/50'
    },
    {
      id: 'CAT-03',
      title: 'Itinéraires Secrets',
      icon: <MapIcon className="text-dust" />,
      desc: 'Oubliez le bitume. Nous vous emmenons là où les GPS perdent le signal. Des pistes muletières séculaires aux crêtes ventées.',
      color: 'bg-white'
    }
  ];

  return (
    <section className="py-24 px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, idx) => (
          <motion.div 
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className={`${card.color} border-2 border-coal p-8 brutal-shadow-beige flex flex-col items-start relative group`}
          >
            <div className="absolute top-0 right-0 p-4 border-l-2 border-b-2 border-coal bg-cream/50">
              {card.icon}
            </div>
            <span className="font-bold text-xs tracking-widest text-coal/40 mb-6 uppercase">
              {card.id}
            </span>
            <h3 className="text-2xl font-extrabold uppercase mb-4 tracking-tight group-hover:text-pine transition-colors">
              {card.title}
            </h3>
            <p className="text-coal/70 leading-relaxed font-medium">
              {card.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Gallery = () => {
  const photos = [
    {
      src: "https://images.unsplash.com/photo-1456518563096-0ff5ee08204e?auto=format&fit=crop&q=80&w=1200",
      label: "COL DE SOMMEILLER",
      span: "col-span-2 row-span-2"
    },
    {
      src: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&q=80&w=600",
      label: "PREP",
      span: "col-span-1 row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1558981420-c532902e58b4?auto=format&fit=crop&q=80&w=600",
      label: "TRACKS",
      span: "col-span-1 row-span-1"
    },
    {
      src: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=1200",
      label: "BIVOUAC",
      span: "col-span-2 row-span-1"
    }
  ];

  return (
    <section className="py-24 px-8 bg-beige/20 border-y-2 border-dust/20 border-dashed">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="h-0.5 flex-grow bg-coal" />
          <h2 className="text-4xl font-extrabold uppercase tracking-tighter">
            CARNET DE ROUTE
          </h2>
          <span className="h-0.5 flex-grow bg-coal" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {photos.map((photo, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`${photo.span} relative group overflow-hidden border-2 border-coal brutal-shadow-beige bg-coal`}
            >
              <img 
                src={photo.src} 
                alt={photo.label}
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute top-0 right-0 p-3 bg-cream/90 border-l-2 border-b-2 border-coal opacity-0 translate-y-[-100%] group-hover:opacity-100 group-hover:translate-y-0 transition-all font-bold text-xs uppercase tracking-widest">
                {photo.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="w-full bg-coal text-cream pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-8 divide-y divide-cream/10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-16">
        <div>
          <h2 className="text-3xl font-extrabold uppercase mb-6 leading-tight italic">
            PATHFINDER MOTORCYCLE TOURING.<br />
            <span className="text-oxide">BUILT FOR THE UNKNOWN.</span>
          </h2>
          <div className="flex gap-4">
            <button className="p-3 border-2 border-cream/20 hover:border-cream transition-colors">
              <Phone size={20} />
            </button>
            <button className="p-3 border-2 border-cream/20 hover:border-cream transition-colors">
              <Mail size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest text-cream/40 mb-6">EXPLORE</h4>
            <ul className="space-y-4 font-bold text-sm">
              <li><a href="#" className="hover:text-oxide transition-colors">TOURS</a></li>
              <li><a href="#" className="hover:text-oxide transition-colors">RENTALS</a></li>
              <li><a href="#" className="hover:text-oxide transition-colors">GUIDES</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs tracking-widest text-cream/40 mb-6">SUPPORT</h4>
            <ul className="space-y-4 font-bold text-sm">
              <li><a href="#" className="hover:text-oxide transition-colors">PRIVACY</a></li>
              <li><a href="#" className="hover:text-oxide transition-colors">TERMS</a></li>
              <li><a href="#" className="hover:text-oxide transition-colors">SAFETY</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="font-bold text-[10px] tracking-widest uppercase opacity-40">
          © 2024 PATHFINDER MOTO. ALL RIGHTS RESERVED.
        </span>
        <div className="flex items-center gap-2">
          <Shield size={16} className="text-oxide" />
          <span className="font-bold text-[10px] tracking-widest uppercase opacity-40">
            OFFICIALLY LICENSED EXPEDITION PARTNER
          </span>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="relative">
      <div className="film-grain" />
      <Header />
      <main>
        <Hero />
        <Features />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
