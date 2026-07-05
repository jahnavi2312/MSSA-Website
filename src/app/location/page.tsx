"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Location() {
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
            <Link href="/blueprint" className="hover:text-[#d4ff3a] transition-all duration-300 italic">The Program Blueprint</Link>
            <Link href="/contact" className="rounded-full bg-[#d4ff3a] px-6 py-2 text-[#152216] font-bold tracking-wide hover:bg-white transition-all duration-300 shadow-lg italic">
              Contact Us ↗
            </Link>
          </div>
        </div>
      </nav>

      {/* BLOCK 1: FROSTED GLASS HEADER BLOCK */}
      <section className="relative min-h-[60vh] flex flex-col justify-center pt-36 px-4 overflow-hidden bg-[#1c3320]">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#3d6e46] opacity-60 blur-[100px]" />
        
        <div className="relative z-10 mx-auto max-w-7xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] shadow-2xl p-8 sm:p-12 lg:p-16 my-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic">// FIELD COORDINATES</span>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-white font-space leading-[0.9]">
            The Academy Arena
          </h1>
          <p className="text-base sm:text-xl text-[#c5dac7] font-luxury italic max-w-2xl mx-auto pt-2">
            Located within the clean, accessible core of Jayalakshmipuram. Plan your arrival parameters and schedule elite range lane training sessions.
          </p>
        </div>
      </section>

      {/* BLOCK 2: TIME GRID METRICS CONTAINER (DEEP GREEN BACKPLANE) */}
      <section className="bg-[#122214] text-[#e3ece4] border-y border-[#1a301d] py-28 shadow-2xl relative z-10">
        <div className="max-w-5xl mx-auto px-6 grid gap-12 md:grid-cols-2 items-center">
          
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic">// ACTIVE RANGE WINDOWS</span>
            <h3 className="text-3xl sm:text-4xl font-black uppercase text-white font-space tracking-tight">Lane Operating Hours</h3>
            <p className="font-luxury text-sm sm:text-base text-[#c5dac7] italic leading-relaxed">
              To preserve peak structural focus and balance personal coaching availability, our lane matrices operate strictly within fixed seasonal parameters.
            </p>
          </div>

          <div className="p-8 rounded-[2rem] border border-white/10 bg-white/[0.02] backdrop-blur-md divide-y divide-white/10 font-medium font-luxury italic text-[#c5dac7]">
            <div className="flex justify-between py-4">
              <span>Tuesday — Saturday</span>
              <span className="font-mono text-[#d4ff3a] not-italic">16:00 - 20:30</span>
            </div>
            <div className="flex justify-between py-4">
              <span>Sundays Grid</span>
              <span className="font-mono text-[#d4ff3a] not-italic">10:00 - 13:30</span>
            </div>
            <div className="flex justify-between py-4 text-red-400/80">
              <span>Mondays Routine</span>
              <span className="uppercase tracking-widest text-xs font-sans font-bold">[ Range Closed ]</span>
            </div>
          </div>

        </div>
      </section>

      {/* BLOCK 3: PHYSICAL ADDRESS MATRIX & INTERACTIVE MAP */}
      <section className="bg-[#f4f7f4] py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-12 items-stretch">
          
          {/* Address Description Block */}
          <div className="lg:col-span-4 flex flex-col justify-between p-8 sm:p-12 bg-white rounded-[2.5rem] border border-[#162418]/10 shadow-xl space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] font-mono tracking-widest font-bold uppercase px-3 py-1 bg-[#162418]/5 rounded text-[#2b4c2f] inline-block">LOCATION SPECIFICATION</span>
              <h4 className="text-2xl font-black uppercase text-[#162418] font-space tracking-tight">Mysuru Registry</h4>
              <p className="font-luxury text-base italic text-slate-600 leading-relaxed">
                Mysore Sports Shooting Academy <br />
                Main Road, Jayalakshmipuram, <br />
                Mysuru, Karnataka 570012
              </p>
            </div>
            
            <div className="pt-4 border-t border-slate-100">
              <p className="text-[11px] font-sans font-bold uppercase text-slate-400 tracking-wider">Immediate Assistance Registry</p>
              <p className="font-mono font-bold text-lg text-[#162418] mt-1">+91 88844 45707</p>
            </div>
          </div>

          {/* Interactive Google Map Frame Embedding */}
          <div className="lg:col-span-8 rounded-[2.5rem] overflow-hidden border border-[#162418]/10 shadow-2xl min-h-[450px] bg-white relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.1172818956973!2d76.6267756758652!3d12.30755919921477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70732df9e51f%3A0x6338b81dbdf26ff5!2sMysore%20sports%20shooting%20academy!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
              className="absolute inset-0 w-full h-full border-0 grayscale opacity-90 contrast-105 hover:grayscale-0 transition-all duration-500"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#122214] text-center py-16 text-[10px] font-mono uppercase tracking-widest text-[#a1bfa3]/30 relative z-10">
        © {new Date().getFullYear()} MSSA ACADEMY LABS. PHYSICAL AND DIGITAL FOOTPRINTS SECURED.
      </footer>

    </main>
  );
}