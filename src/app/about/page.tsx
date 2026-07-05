"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function About() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#f4f7f4] text-[#152216] antialiased selection:bg-[#d4ff3a] selection:text-[#152216] overflow-x-hidden relative font-sans">
      
      {/* BACKGROUND DECORATIVE BLOBS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#1c3820] opacity-40 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#27442b] opacity-30 blur-[140px]" />
      </div>

      {/* 1. GLASSMORPHIC TOP NAVBAR */}
      <nav className={`fixed top-4 left-4 right-4 z-50 rounded-3xl border border-[#233825]/20 backdrop-blur-md transition-all duration-500 bg-[#162418]/80 shadow-2xl ${
        isScrolled ? "py-3 bg-[#111c12]/90 border-[#d4ff3a]/30" : "py-5"
      }`}>
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
          
          {/* Logo Block */}
          <Link href="/" className="flex items-center gap-4 group">
            <div className="h-14 w-16 overflow-hidden rounded-full bg-white border border-[#233825]/40 shrink-0 flex items-center justify-center shadow-xl">
              <img 
                src="/mssa-logo.jpeg.jpeg" 
                alt="MSSA Logo" 
                className="h-full w-full object-cover scale-105"
              />
            </div>
            <div className="flex flex-col justify-center font-serif">
              <span className="font-black font-space tracking-tighter text-3xl uppercase leading-none text-[#d4ff3a]">
                MSSA
              </span>
              <span className="text-xs font-bold tracking-wide text-[#e3ece4]/90 mt-1 hidden sm:inline italic">
                Mysore Sports Shooting Academy
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide text-[#e3ece4]/90 font-luxury">
            <Link href="/" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Home</Link>
            <Link href="/gallery" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Gallery</Link>
            <Link href="/blueprint" className="hover:text-[#d4ff3a] transition-all duration-300 italic">The Program Blueprint</Link>
            <Link href="/location" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Location</Link>
            <Link href="/contact" className="rounded-full bg-[#d4ff3a] px-6 py-2 text-[#152216] font-bold tracking-wide hover:bg-white transition-all duration-300 shadow-lg italic">
              Contact Us ↗
            </Link>
          </div>
        </div>
      </nav>

      {/* BLOCK 1: HERITAGE CREDIBILITY HEADER */}
      <section className="relative min-h-screen flex flex-col justify-center pt-36 px-4 overflow-hidden bg-[#1c3320]">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#3d6e46] opacity-60 blur-[100px]" />
        
        <div className="relative z-10 mx-auto max-w-7xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] shadow-2xl p-8 sm:p-12 lg:p-16 my-8">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic">// THE FOUNDATION CREDO</span>
                <span className="px-3 py-1 text-[12px] tracking-widest uppercase font-bold text-white bg-white/10 border border-white/20 rounded-full font-mono">Est. 2021</span>
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter uppercase text-white font-space leading-[0.95]">
                Cultivating Absolute <br /><span className="text-[#d4ff3a]">Marksmanship Consistency</span>
              </h1>
              <p className="text-base sm:text-xl text-[#c5dac7] font-serif font-luxury italic leading-relaxed pt-2">
                "We believe precision is not a random occurrence. It is an engineering process of the body and mind, built shot by shot through structured discipline and elite visual analysis since our doors opened in 2021."
              </p>
            </div>

            <div className="lg:col-span-5 group">
              <div className="aspect-[4/3] w-full bg-[#162418]/60 border border-white/10 overflow-hidden rounded-3xl shadow-2xl backdrop-blur-md">
                <img 
                  src="/mssa-logo.jpeg.jpeg" 
                  alt="Academy Training Environment" 
                  className="h-full w-full object-cover opacity-90 contrast-115 transition-transform duration-700 group-hover:scale-103"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* NEW BLOCK: THE TIMELINE MATRIX (Luxury Brand History Tracking) */}
      <section className="bg-[#f4f7f4] py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          
          <div className="max-w-2xl space-y-2 border-b border-[#162418]/10 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2b4c2f] block font-luxury italic">// CHRONOLOGICAL EVOLUTION</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase text-[#162418] font-space">Our History</h2>
          </div>

          <div className="relative border-l border-[#162418]/10 ml-4 md:ml-32 space-y-16">
            {[
              {
                year: "2021",
                title: "The Initial Target Break",
                desc: "MSSA was established in Jayalakshmipuram with a single mission: to bring international-standard 10m target systems directly to Mysuru. We laid down our first electronic sensor paths and set up foundational safety systems for the region's initial walk-in shooting enthusiasts."
              },
              {
                year: "2023",
                title: "Electronic Calibration Upgrade",
                desc: "To bridge the gap between amateur practice and serious match scoring, we completely re-engineered our pipeline. Integrating professional electronic monitoring arrays enabled real-time sub-millimeter diagnostic tracking for high-performance shooters."
              },
              {
                year: "2025-2026",
                title: "National Circuit Dominance",
                desc: "Transitioning from a localized training academy into a proven regional hub. Securing the coveted State Championship Rolling Trophy solidified our training curriculum, systematically propelling our top shooters onto the elite national match stages."
              }
            ].map((milestone, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                {/* Visual Node Pin Indicator */}
                <div className="absolute -left-[9px] top-1 bg-[#162418] border-4 border-[#f4f7f4] h-4 w-4 rounded-full group-hover:bg-[#2b4c2f] transition-colors duration-300" />
                
                {/* Fixed Asymmetric Date Tag for Desktop */}
                <div className="absolute left-[-140px] top-0 hidden md:block text-right w-24 font-space font-black text-2xl text-[#2b4c2f]/40 group-hover:text-[#162418] transition-colors duration-300">
                  {milestone.year}
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-sans text-[#2b4c2f] block md:hidden">{milestone.year}</span>
                  <h4 className="text-xl sm:text-2xl font-black uppercase text-[#162418] font-space tracking-tight">{milestone.title}</h4>
                  <p className="font-luxury text-base sm:text-lg italic text-slate-600 leading-relaxed max-w-3xl">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* BLOCK 2: ROSTER CREDIBILITY PROOF ROW */}
      <section className="bg-[#122214] text-[#e3ece4] border-t border-[#1a301d] py-32 shadow-2xl relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid gap-16 lg:grid-cols-12 items-center">
          
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic">// TOURNAMENT PROVEN</span>
              <h2 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase text-white font-space leading-none">
                Our Championship <br />Legacy Matrix
              </h2>
            </div>
            
            <div className="text-[#c5dac7] text-base sm:text-lg font-serif font-luxury italic leading-relaxed space-y-6">
              <p>
                Mysore Sports Shooting Academy stands proudly as the home of the "State Championship Rolling Trophy Winners". We don't measure our success through vague ideals, but through the official tournament leaderboards of the national circuit.
              </p>
              <p>
                Our structural focus has continuously yielded elite performance profiles, successfully sending prominent, highly refined marksmen straight to the National Championships. 
              </p>
              <p>
                Whether tailoring target tracking data for a seasoned tournament shooter or establishing base muscle memory geometry for a new enthusiast, the standard of our coaching staff remains uncompromised across all lanes.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-12 gap-4 relative mt-12 lg:mt-0">
            <div className="col-span-12 aspect-[4/3] bg-[#192f1b] border border-white/5 relative overflow-hidden rounded-3xl shadow-xl">
              <img src="image8.jpeg" alt="Championship Range Target" className="w-full h-full object-cover match-target contrast-115" onError={(e)=>e.currentTarget.style.display='none'}/>
            </div>
          </div>

        </div>
      </section>

      {/* BLOCK 3: SPECIFICATIONS & ARENA DETAILS */}
      <section className="bg-[#f4f7f4] py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#162418]/10 pb-8">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2b4c2f] block font-luxury italic">// RANGE ARCHITECTURE</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase text-[#162418] font-space">Technical Parameters</h2>
            </div>
            <p className="text-sm font-serif font-luxury italic text-slate-500 max-w-xs leading-relaxed">
              Every system parameter inside our facility is built to mimic identical Olympic layouts.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 font-luxury">
            <div className="p-8 rounded-3xl border border-[#162418]/10 bg-white shadow-md space-y-3">
              <h4 className="text-xl font-black uppercase text-[#162418] font-space tracking-tight not-italic">10m Electronic Targets</h4>
              <p className="text-sm font-serif italic text-slate-600 leading-relaxed">
                Equipped with premium indoor international electronic scoring targets, tracking shot groupings with immediate sub-millimeter precision.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-[#162418]/10 bg-white shadow-md space-y-3">
              <h4 className="text-xl font-black uppercase text-[#162418] font-space tracking-tight not-italic">Dual Olympic Modalities</h4>
              <p className="text-sm font-serif italic text-slate-600 leading-relaxed">
                Lanes and weapon allocations are calibrated specifically to support both Olympic 10m Air Rifle and 10m Air Pistol disciplines.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-[#162418]/10 bg-white shadow-md space-y-3">
              <h4 className="text-xl font-black uppercase text-[#162418] font-space tracking-tight not-italic">Rigid Safety Protocols</h4>
              <p className="text-sm font-serif italic text-slate-600 leading-relaxed">
                Managed under strict range control officer guidelines to provide a completely safe, intensely focused, and silent training zone.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#122214] text-center py-16 text-[10px] font-mono uppercase tracking-widest text-[#a1bfa3]/30 relative z-10">
        © {new Date().getFullYear()} MSSA ACADEMY LABS. DATA PROFILE COMPLETELY BALANCED.
      </footer>

    </main>
  );
}