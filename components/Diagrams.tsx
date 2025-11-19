
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Activity, Heart, Wind, Thermometer, Cigarette, AlertCircle, Shield } from 'lucide-react';

// --- AQI GAUGE DIAGRAM ---
export const AQIGauge: React.FC = () => {
  const aqi = 251;
  const maxAQI = 500;
  
  // Categories based on AQI standard colors
  const categories = [
    { label: "Good", max: 50, color: "#10B981" },
    { label: "Satisfactory", max: 100, color: "#84CC16" },
    { label: "Moderate", max: 200, color: "#F59E0B" },
    { label: "Poor", max: 300, color: "#EF4444" },
    { label: "Very Poor", max: 400, color: "#B91C1C" },
    { label: "Severe", max: 500, color: "#581C87" }
  ];

  // Calculate rotation. 251 falls into the 5th category (Very Poor / Unhealthy)
  const rotation = (aqi / maxAQI) * 180;

  return (
    <div className="flex flex-col items-center p-8 bg-stone-900 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-stone-800 w-full max-w-md relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-purple-900/5 pointer-events-none"></div>
      
      <h3 className="font-serif text-xl mb-8 text-stone-200 relative z-10">Real-time AQI Index</h3>
      
      <div className="relative w-64 h-32 overflow-hidden mb-4 z-10">
          {/* Gauge Background */}
          <div className="absolute bottom-0 left-0 w-full h-full rounded-t-full bg-stone-800 border-t border-x border-stone-700"></div>
          
          {/* Color Segments */}
          <div className="absolute bottom-0 left-0 w-full h-full rounded-t-full overflow-hidden opacity-80">
            <div className="w-full h-full relative">
               {categories.map((cat, i) => {
                   const startDeg = i === 0 ? 0 : (categories[i-1].max / maxAQI) * 180;
                   const endDeg = (cat.max / maxAQI) * 180;
                   const span = endDeg - startDeg;
                   return (
                       <div 
                        key={i}
                        className="absolute bottom-0 left-1/2 origin-bottom-left w-full h-full"
                        style={{ 
                            backgroundColor: cat.color,
                            transform: `rotate(${startDeg - 180}deg) skewX(${90 - span}deg)`,
                            boxShadow: '0 0 10px currentColor'
                        }}
                       ></div>
                   )
               })}
            </div>
          </div>

          {/* Needle */}
          <motion.div 
            className="absolute bottom-0 left-1/2 w-1.5 h-28 bg-white origin-bottom rounded-full z-20 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            initial={{ rotate: -90 }}
            animate={{ rotate: rotation - 90 }}
            transition={{ type: "spring", stiffness: 40, damping: 12, delay: 0.5 }}
          >
              <div className="w-5 h-5 bg-stone-950 rounded-full absolute -bottom-2.5 -left-[7px] border-2 border-white"></div>
          </motion.div>
      </div>

      <div className="text-center mt-2 relative z-10">
          <div className="text-6xl font-serif font-bold text-white mb-2 drop-shadow-md">{aqi}</div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-900/40 text-purple-200 border border-purple-700/50 rounded-full text-sm font-bold uppercase tracking-wide shadow-[0_0_15px_rgba(126,34,206,0.3)]">
            <AlertCircle size={14}/> Very Unhealthy
          </div>
      </div>

      <div className="mt-8 w-full grid grid-cols-3 gap-2 text-center text-[10px] text-stone-500 uppercase tracking-widest font-bold relative z-10">
          <div className="group cursor-help">
            PM2.5
            <br/>
            <span className="text-white text-sm group-hover:text-red-500 transition-colors">200.5</span>
          </div>
          <div className="border-x border-stone-800">
            PM10
            <br/>
            <span className="text-stone-600 text-sm">--</span>
          </div>
          <div>
            Temp
            <br/>
            <span className="text-stone-600 text-sm">--</span>
          </div>
      </div>
    </div>
  );
};

// --- CIGARETTE EQUIVALENCE DIAGRAM ---
export const CigaretteEquivalence: React.FC = () => {
  // 200.5 / 22 approx 9.1
  const cigaretteCount = 9;
  
  return (
    <div className="flex flex-col items-center p-8 bg-gradient-to-br from-stone-900 to-stone-950 rounded-xl border border-stone-800 my-8 shadow-2xl relative overflow-hidden group">
      {/* Smoke overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(120,120,120,0.1),transparent)] pointer-events-none"></div>
      
      <h3 className="font-serif text-xl mb-2 text-white relative z-10">Daily Toxic Load</h3>
      <p className="text-sm text-stone-400 mb-8 text-center max-w-md relative z-10">
        Breathing this air for 24 hours equals smoking approximately:
      </p>

      <div className="grid grid-cols-5 gap-y-8 gap-x-4 mb-10 relative z-10">
         {[...Array(cigaretteCount)].map((_, i) => (
             <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50, rotate: Math.random() * 10 - 5 }}
                whileInView={{ opacity: 1, y: 0, rotate: Math.random() * 10 - 5 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="flex flex-col items-center"
             >
                 {/* Realistic Cigarette Graphic */}
                 <div className="w-3 h-20 bg-stone-200 rounded-sm relative overflow-visible shadow-lg transform hover:scale-110 transition-transform duration-300">
                    {/* Filter */}
                    <div className="absolute top-0 left-0 right-0 h-6 bg-[url('https://www.transparenttextures.com/patterns/felt.png')] bg-orange-300 border-b border-orange-900/20 rounded-t-sm"></div>
                    
                    {/* Burning Tip */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-stone-400 group-hover:bg-red-500 group-hover:shadow-[0_0_10px_#ef4444] transition-all duration-1000"></div>
                    
                    {/* Smoke Particle */}
                    <motion.div 
                        className="absolute -bottom-4 left-0 w-full h-12 bg-stone-500/20 blur-xl rounded-full"
                        animate={{ y: [-10, -20], opacity: [0, 0.6, 0], scale: [0.5, 1.5] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: Math.random() * 2 }}
                    />
                 </div>
             </motion.div>
         ))}
         
         {/* The 0.1 Cigarette */}
         <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 0.5, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            className="flex flex-col items-center justify-end pb-2"
         >
            <div className="w-3 h-4 bg-stone-200/30 rounded-b-sm border-t border-stone-600 border-dashed"></div>
         </motion.div>
      </div>

      <div className="w-full h-px bg-stone-800 mb-6 relative z-10"></div>

      <div className="flex justify-between w-full text-stone-400 text-sm relative z-10">
          <div className="flex items-center gap-2">
              <Wind size={16} className="text-stone-500"/>
              <span>PM2.5 <span className="text-stone-600 text-xs">vs</span> 22µg</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-orange-900/20 border border-orange-900/30 rounded text-orange-500">
              <Cigarette size={16} />
              <span className="font-bold">9.1 Cigs</span>
          </div>
      </div>
    </div>
  );
};

// --- HEALTH RISK GRID ---
export const HealthRiskGrid: React.FC = () => {
    const risks = [
        { 
            icon: <Wind className="text-blue-400" />, 
            title: "Lungs", 
            desc: "PM2.5 travels deep into the alveoli, causing inflammation, asthma flare-ups, and reduced oxygen absorption."
        },
        { 
            icon: <Heart className="text-red-500" />, 
            title: "Heart", 
            desc: "Exposure triggers systemic inflammation, raising blood pressure and increasing the risk of cardiac arrest."
        },
        { 
            icon: <Activity className="text-yellow-500" />, 
            title: "Children", 
            desc: "With faster breathing rates, kids inhale more toxins per body weight. Stunts lung growth permanently."
        },
        { 
            icon: <Shield className="text-stone-400" />, 
            title: "Immunity", 
            desc: "Chronic exposure weakens the immune system, making the body more susceptible to respiratory infections."
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {risks.map((risk, i) => (
                <div key={i} className="p-6 bg-stone-900 rounded-xl border border-stone-800 shadow-lg hover:border-stone-600 transition-all hover:-translate-y-1 group">
                    <div className="w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center mb-4 border border-stone-700 group-hover:bg-stone-700 transition-colors shadow-inner">
                        {risk.icon}
                    </div>
                    <h4 className="font-serif text-lg text-white mb-2">{risk.title}</h4>
                    <p className="text-sm text-stone-400 leading-relaxed group-hover:text-stone-300 transition-colors">{risk.desc}</p>
                </div>
            ))}
        </div>
    )
}
