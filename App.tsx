
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { AtmosphereScene, CityScene } from './components/QuantumScene';
import { AQIGauge, CigaretteEquivalence, HealthRiskGrid } from './components/Diagrams';
import { ArrowDown, Menu, X, Wind, AlertTriangle, Skull, Activity } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 selection:bg-red-900 selection:text-white font-sans">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-stone-950/90 backdrop-blur-md border-b border-stone-800 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className={`w-8 h-8 rounded flex items-center justify-center text-stone-950 font-bold text-xl shadow-[0_0_15px_rgba(239,68,68,0.5)] pb-1 transition-colors ${scrolled ? 'bg-red-600' : 'bg-stone-200'}`}>
              <AlertTriangle size={18} />
            </div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              AIR<span className="text-red-600">HAZARD</span> <span className="font-normal text-stone-500 text-sm">DELHI</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-400">
            <a href="#status" onClick={scrollToSection('status')} className="hover:text-red-500 transition-colors cursor-pointer uppercase">Status</a>
            <a href="#analysis" onClick={scrollToSection('analysis')} className="hover:text-red-500 transition-colors cursor-pointer uppercase">Toxicity</a>
            <a href="#health" onClick={scrollToSection('health')} className="hover:text-red-500 transition-colors cursor-pointer uppercase">Risks</a>
            <a href="#precautions" onClick={scrollToSection('precautions')} className="px-5 py-2 bg-red-900/20 border border-red-900/50 text-red-400 rounded hover:bg-red-900/40 transition-all shadow-[0_0_10px_rgba(220,38,38,0.2)] cursor-pointer uppercase text-xs font-bold tracking-widest">
              Protocol
            </a>
          </div>

          <button className="md:hidden text-stone-200 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-stone-900 flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in text-stone-300">
            <a href="#status" onClick={scrollToSection('status')} className="hover:text-red-500 transition-colors cursor-pointer uppercase">Status</a>
            <a href="#analysis" onClick={scrollToSection('analysis')} className="hover:text-red-500 transition-colors cursor-pointer uppercase">Toxicity</a>
            <a href="#health" onClick={scrollToSection('health')} className="hover:text-red-500 transition-colors cursor-pointer uppercase">Risks</a>
            <a href="#precautions" onClick={scrollToSection('precautions')} className="px-6 py-3 bg-red-900 text-white rounded shadow-lg cursor-pointer">
              Safety Protocol
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-stone-950">
        <AtmosphereScene />
        
        {/* Gradient Overlay for "Toxic" feel */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(88,28,135,0.15)_0%,rgba(12,10,9,0.8)_60%,rgba(12,10,9,1)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 border border-red-500/30 text-red-500 text-xs tracking-[0.3em] uppercase font-bold rounded bg-black/40 backdrop-blur-md shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse shadow-[0_0_10px_#dc2626]"></span> Critical Alert
          </div>
          
          <div className="relative inline-block mb-4">
             <h1 className="font-serif text-8xl md:text-9xl lg:text-[12rem] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-stone-100 to-stone-600 drop-shadow-2xl">
               251
             </h1>
             <div className="absolute -top-4 -right-4 md:top-4 md:-right-12 rotate-12 bg-purple-900 text-purple-100 px-3 py-1 text-xs font-bold tracking-widest border border-purple-500/50 shadow-[0_0_15px_rgba(147,51,234,0.4)]">
                AQI
             </div>
          </div>
          
          <h2 className="font-sans font-black text-red-500 text-3xl md:text-5xl tracking-widest uppercase mb-8 drop-shadow-[0_2px_10px_rgba(220,38,38,0.5)]">
            Very Unhealthy
          </h2>
          
          <p className="max-w-xl mx-auto text-lg md:text-xl text-stone-400 font-light leading-relaxed mb-12 border-l-2 border-red-900 pl-6 text-left">
            PM2.5 levels have hit <span className="text-white font-bold">200.5 µg/m³</span>. The air is currently toxic to all groups. Immediate precautions are required to prevent respiratory damage.
          </p>
          
          <div className="flex justify-center">
             <a href="#status" onClick={scrollToSection('status')} className="group flex flex-col items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-300 transition-colors cursor-pointer">
                <span className="tracking-widest text-xs uppercase">Detailed Analysis</span>
                <span className="p-2 border border-stone-800 rounded-full group-hover:border-stone-500 transition-colors bg-stone-900/50 backdrop-blur">
                    <ArrowDown size={16} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main className="relative z-20 bg-stone-950">
        {/* Status Section */}
        <section id="status" className="py-24 border-t border-stone-900">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-5">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-purple-500 uppercase">Current Metrics</div>
              <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight text-white">The Invisible Killer</h2>
              <p className="text-lg text-stone-400 leading-relaxed mb-6">
                At AQI 251, the air is laden with <strong className="text-white">PM2.5</strong> particles. These are 30x smaller than a human hair and penetrate directly into the bloodstream.
              </p>
              <div className="p-6 bg-red-950/20 border border-red-900/30 rounded-lg">
                <h4 className="text-red-400 font-bold mb-2 flex items-center gap-2"><AlertTriangle size={16}/> Immediate Danger</h4>
                <p className="text-sm text-red-200/70">
                  "Long-term exposure se heart aur lungs dono pe pressure padta hai." <br/>
                  <span className="text-xs opacity-50 mt-1 block">— Increases risk of asthma attacks and heart failure.</span>
                </p>
              </div>
            </div>
            <div className="md:col-span-7 flex justify-center">
               <AQIGauge />
            </div>
          </div>
        </section>

        {/* Analysis: Cigarettes */}
        <section id="analysis" className="py-24 bg-stone-900 relative overflow-hidden">
            {/* Background visual noise */}
            <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1">
                        <CigaretteEquivalence />
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-orange-500 text-xs font-bold tracking-widest uppercase rounded mb-6 border border-stone-700">
                            <Skull size={14}/> Toxic Equivalence
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">You Are Smoking</h2>
                        <div className="space-y-6 text-lg text-stone-400">
                            <p>
                                Based on the Berkeley Earth rule-of-thumb, pollution exposure is calculated as: <br/>
                                <code className="bg-stone-800 text-stone-300 px-2 py-1 rounded text-sm font-mono mt-2 inline-block">22 µg/m³ PM2.5 ≈ 1 cigarette/day</code>
                            </p>
                            <p>
                                With current levels at <strong className="text-white">200.5 µg/m³</strong>:
                            </p>
                            <div className="text-3xl text-white font-serif italic border-l-4 border-orange-600 pl-4 py-2 bg-gradient-to-r from-orange-900/20 to-transparent">
                                200.5 ÷ 22 ≈ <span className="text-orange-500 font-bold">9.1 Cigarettes</span>
                            </div>
                            <p>
                                Even non-smokers, children, and the elderly are involuntarily consuming this toxic load every single day.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Health Risks */}
        <section id="health" className="py-24 bg-stone-950 border-t border-stone-900">
             <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-red-500 uppercase">Bodily Impact</div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-4 text-white">Who Is At Risk?</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">
                        "Sabhi log, especially children, elderly, aur jinke lungs/heart weak hote hain."
                    </p>
                </div>

                <HealthRiskGrid />
             </div>
        </section>

        {/* Precautions / Visual Scene */}
        <section id="precautions" className="py-24 bg-stone-900 border-t border-stone-800">
             <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-6 relative min-h-[500px] order-2 md:order-1">
                    <div className="absolute inset-0 bg-stone-800 rounded overflow-hidden border border-stone-700 shadow-2xl">
                        <CityScene />
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                            <div className="text-xs text-orange-500 font-bold uppercase tracking-widest mb-1">Simulation</div>
                            <div className="text-stone-400 text-sm font-serif italic">
                                Visibility reduced. Smog layer dense.
                            </div>
                        </div>
                    </div>
                </div>
                <div className="md:col-span-6 flex flex-col justify-center pl-0 md:pl-8 order-1 md:order-2">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-purple-500 uppercase">Survival Guide</div>
                    <h2 className="font-serif text-4xl mb-8 text-white">Tum Kya Kar Sakte Ho?</h2>
                    
                    <div className="space-y-8">
                        <div className="group">
                            <h3 className="font-bold text-xl text-white mb-2 group-hover:text-purple-400 transition-colors flex items-center gap-3">
                                <span className="w-8 h-8 rounded bg-stone-800 flex items-center justify-center text-sm border border-stone-700">01</span>
                                Mask Up (N95 Only)
                            </h3>
                            <p className="text-stone-400 pl-11">Simple cloth masks don't work. You need N95/N99 to filter PM2.5 particles.</p>
                        </div>

                        <div className="group">
                            <h3 className="font-bold text-xl text-white mb-2 group-hover:text-purple-400 transition-colors flex items-center gap-3">
                                <span className="w-8 h-8 rounded bg-stone-800 flex items-center justify-center text-sm border border-stone-700">02</span>
                                Stop Outdoor Exercise
                            </h3>
                            <p className="text-stone-400 pl-11">"Bahar kaam kam karo." Running forces you to inhale 10x more pollutants deeply into your lungs.</p>
                        </div>

                        <div className="group">
                            <h3 className="font-bold text-xl text-white mb-2 group-hover:text-purple-400 transition-colors flex items-center gap-3">
                                <span className="w-8 h-8 rounded bg-stone-800 flex items-center justify-center text-sm border border-stone-700">03</span>
                                Seal Your Home
                            </h3>
                            <p className="text-stone-400 pl-11">Keep windows shut. Use air purifiers if available. Maintain hydration to keep throat moist.</p>
                        </div>
                    </div>
                    
                    <div className="mt-10 p-6 bg-purple-900/20 border border-purple-500/30 rounded">
                        <p className="font-serif text-lg text-purple-200 italic mb-3">
                            "Agar chest tightness ya breathing heavy lage to turant rest lo aur doctor se sampark karo."
                        </p>
                        <div className="flex items-center gap-2 text-xs font-bold text-purple-500 tracking-wider uppercase">
                             <Activity size={14} /> Medical Warning
                        </div>
                    </div>
                </div>
             </div>
        </section>

      </main>

      <footer className="bg-stone-950 text-stone-500 py-12 border-t border-stone-900">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-stone-300 font-serif font-bold text-2xl mb-2 tracking-wide">AIR<span className="text-red-700">HAZARD</span></div>
                <p className="text-sm">Visualizing the invisible threat of Air Pollution.</p>
            </div>
            <div className="text-xs text-stone-600">
                PM2.5 Data: 200.5 µg/m³ | Equivalence: Berkeley Earth
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
