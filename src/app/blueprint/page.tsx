"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function ProgramBlueprint() {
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

          {/* Navigation Matrix */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide text-[#e3ece4]/90 font-luxury">
            <Link href="/" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Home</Link>
            <Link href="/about" className="hover:text-[#d4ff3a] transition-all duration-300 italic">About Us</Link>
            <Link href="/gallery" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Gallery</Link>
            <Link href="/location" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Location</Link>
            <Link href="/contact" className="rounded-full bg-[#d4ff3a] px-6 py-2 text-[#152216] font-bold tracking-wide hover:bg-white transition-all duration-300 shadow-lg italic">
              Contact Us ↗
            </Link>
          </div>
        </div>
      </nav>

      {/* BLOCK 1: FROSTED GLASS HEADER BLOCK */}
      <section className="relative min-h-[65vh] flex flex-col justify-center pt-36 px-4 overflow-hidden bg-[#1c3320]">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#3d6e46] opacity-60 blur-[100px]" />
        
        <div className="relative z-10 mx-auto max-w-7xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] shadow-2xl p-8 sm:p-12 lg:p-16 my-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic"></span>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-white font-space leading-[0.9]">
            Operational Architecture
          </h1>
          <p className="text-base sm:text-xl text-[#c5dac7] font-luxury italic max-w-2xl mx-auto pt-2">
            A meticulous breakdown of our high-performance facility infrastructure and the specialized developmental tracks engineered for competitive success.
          </p>
        </div>
      </section>

      {/* BLOCK 2: INFRASTRUCTURE SPLIT (SOLID FOREST DEEP GREEN BLOCK) */}
      <section className="bg-[#122214] text-[#e3ece4] border-y border-[#1a301d] py-32 shadow-2xl relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid gap-16 lg:grid-cols-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic"></span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-white font-space leading-none">
              Range Assets &<br />Provisions
            </h2>
            <p className="text-[#c5dac7] text-base sm:text-lg font-luxury italic leading-relaxed">
              We eliminate technical barriers by equipping every lane with world-class computational tracking systems and premium equipment allocations from day one.
            </p>
          </div>

          <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
            <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm space-y-3">
              <h4 className="text-xl font-black uppercase text-white font-space tracking-tight">Olympic 10m Systems</h4>
              <p className="font-luxury text-sm italic text-[#c5dac7] leading-relaxed">
                International specification indoor configurations featuring active electronic sensor modules for instant, sub-millimeter shot tracking visualization.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm space-y-3">
              <h4 className="text-xl font-black uppercase text white font-space tracking-tight">Equipment Allocation</h4>
              <p className="font-luxury text-sm italic text-[#c5dac7] leading-relaxed">
                Immediate access to top-tier match air weapons, weight-calibrated precision pellets, dynamic posture suits, and rigid safety gear configurations.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* BLOCK 3: THE STRATIFIED DEVELOPMENT PATHWAYS (IVORY MULTI-CARD PANEL) */}
      <section className="bg-[#f4f7f4] py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          
          <div className="max-w-2xl space-y-2 border-b border-[#162418]/10 pb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2b4c2f] block font-luxury italic"></span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase text-[#162418] font-space">Instruction Pathways</h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-3 font-luxury">
            
            {/* Pathway 1 */}
            <div className="p-8 rounded-[2.5rem] border border-[#162418]/10 bg-white shadow-xl flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase px-3 py-1 bg-[#162418]/5 rounded text-[#2b4c2f]">TRACK 01</span>
                <h3 className="text-2xl font-black uppercase text-[#162418] font-space tracking-tight not-italic">Walk-In Experience</h3>
                <p className="text-sm italic text-slate-600 leading-relaxed">
                  The absolute gateway track designed for recreational visitors, curiosity sessions, and foundational introduction modules.
                </p>
                <ul className="space-y-2 text-xs text-slate-500 font-sans font-medium not-italic pt-2">
                  <li className="flex items-center gap-2">✓ Dynamic range safety brief orientation</li>
                  <li className="flex items-center gap-2">✓ Full air weapon assembly allocation</li>
                  <li className="flex items-center gap-2">✓ 50 diagnostic lane record matches</li>
                </ul>
              </div>
              <Link href="/contact" className="w-full text-center py-3 rounded-full bg-[#162418] text-[#d4ff3a] font-bold tracking-wide text-xs uppercase font-sans hover:bg-[#2b4c2f] transition-all">
                Book Trial Session
              </Link>
            </div>

            {/* Pathway 2 */}
            <div className="p-8 rounded-[2.5rem] border border-[#162418]/10 bg-white shadow-xl flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase px-3 py-1 bg-[#162418]/5 rounded text-[#2b4c2f]">TRACK 02</span>
                <h3 className="text-2xl font-black uppercase text-[#162418] font-space tracking-tight not-italic">Foundation Course</h3>
                <p className="text-sm italic text-slate-600 leading-relaxed">
                  A immersive 1-month structured framework detailing muscle control geometry and fundamental stabilization routines.
                </p>
                <ul className="space-y-2 text-xs text-slate-500 font-sans font-medium not-italic pt-2">
                  <li className="flex items-center gap-2">✓ Stance geometry adjustments</li>
                  <li className="flex items-center gap-2">✓ Skeletal breathing synchronization</li>
                  <li className="flex items-center gap-2">✓ Sighting system alignment theory</li>
                </ul>
              </div>
              <Link href="/contact" className="w-full text-center py-3 rounded-full bg-[#162418] text-[#d4ff3a] font-bold tracking-wide text-xs uppercase font-sans hover:bg-[#2b4c2f] transition-all">
                Enroll In Course
              </Link>
            </div>

            {/* Pathway 3 */}
            <div className="p-8 rounded-[2.5rem] border border-[#162418]/10 bg-white shadow-xl flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase px-3 py-1 bg-[#162418]/5 rounded text-[#2b4c2f]">TRACK 03</span>
                <h3 className="text-2xl font-black uppercase text-[#162418] font-space tracking-tight not-italic">Advanced Tournament</h3>
                <p className="text-sm italic text-slate-600 leading-relaxed">
                  Elite match simulation blueprints tailored directly for state level ranking athletes and national trophy candidates.
                </p>
                <ul className="space-y-2 text-xs text-slate-500 font-sans font-medium not-italic pt-2">
                  <li className="flex items-center gap-2">✓ SCATT visual tracing grid diagnostics</li>
                  <li className="flex items-center gap-2">✓ Match pressure mental conditioning</li>
                  <li className="flex items-center gap-2">✓ National rule metric alignment</li>
                </ul>
              </div>
              <Link href="/contact" className="w-full text-center py-3 rounded-full bg-[#d4ff3a] text-[#152216] font-bold tracking-wide text-xs uppercase font-sans hover:bg-[#162418] hover:text-[#d4ff3a] transition-all">
                Request Profile Review
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#122214] text-center py-16 text-[10px] font-mono uppercase tracking-widest text-[#a1bfa3]/30 relative z-10">
        © {new Date().getFullYear()} MSSA ACADEMY LABS. BLUEPRINT SCHEMATICS ABSOLUTE.
      </footer>

    </main>
  );
}