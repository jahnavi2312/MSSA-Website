"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { galleryItems } from "../../galleryData"; // Fixed to point up two levels into src/

export default function Gallery() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredItems = activeFilter === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <main className="min-h-screen bg-[#f4f7f4] text-[#152216] antialiased selection:bg-[#d4ff3a] selection:text-[#152216] overflow-x-hidden relative font-sans">
      
      {/* BACKGROUND DECORATIVE BLOBS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#1c3820] opacity-40 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#27442b] opacity-30 blur-[140px]" />
      </div>

      {/* GLASSMORPHIC TOP NAVBAR */}
      <nav className={`fixed top-4 left-4 right-4 z-50 rounded-3xl border border-[#233825]/20 backdrop-blur-md transition-all duration-500 bg-[#162418]/80 shadow-2xl ${
        isScrolled ? "py-3 bg-[#111c12]/90 border-[#d4ff3a]/30" : "py-5"
      }`}>
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="h-14 w-16 overflow-hidden rounded-full bg-white border border-[#233825]/40 shrink-0 flex items-center justify-center shadow-xl">
              <img src="/mssa-logo.jpeg.jpeg" alt="MSSA Logo" className="h-full w-full object-cover scale-105" />
            </div>
            <div className="flex flex-col justify-center font-serif">
              <span className="font-black font-space tracking-tighter text-3xl uppercase leading-none text-[#d4ff3a]">MSSA</span>
              <span className="text-xs font-bold tracking-wide text-[#e3ece4]/90 mt-1 hidden sm:inline italic">Mysore Sports Shooting Academy</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide text-[#e3ece4]/90 font-luxury">
            <Link href="/" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Home</Link>
            <Link href="/about" className="hover:text-[#d4ff3a] transition-all duration-300 italic">About Us</Link>
            <Link href="/blueprint" className="hover:text-[#d4ff3a] transition-all duration-300 italic">The Program Blueprint</Link>
            <Link href="/location" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Location</Link>
            <Link href="/contact" className="rounded-full bg-[#d4ff3a] px-6 py-2 text-[#152216] font-bold tracking-wide hover:bg-white transition-all duration-300 shadow-lg italic">Contact Us ↗</Link>
          </div>
        </div>
      </nav>

      {/* HEADER SECTION */}
      <section className="relative min-h-[60vh] flex flex-col justify-center pt-36 px-4 overflow-hidden bg-[#1c3320]">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#3d6e46] opacity-60 blur-[100px]" />
        <div className="relative z-10 mx-auto max-w-7xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] shadow-2xl p-8 sm:p-12 lg:p-16 my-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic"></span>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-white font-space leading-[0.9]">Inside The Target Matrix</h1>
          <p className="text-base sm:text-xl text-[#c5dac7] font-serif font-luxury italic max-w-2xl mx-auto pt-2">Explore real-time captures from our indoor range layouts, athlete stance modifications, and tournament validation frameworks.</p>
        </div>
      </section>

      {/* GRID SECTION */}
      <section className="bg-[#f4f7f4] py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className=" font-serif flex flex-wrap items-center justify-center gap-6 font-luxury text-base sm:text-lg border-b border-[#162418]/10 pb-6">
            {[
              { id: "all", label: "All Records" },
              { id: "lanes", label: "Range Architecture" },
              { id: "training", label: "Athlete Calibration" },
              { id: "matches", label: "Championship Legacy" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`pb-2 transition-all px-4 italic relative ${activeFilter === tab.id ? "text-[#162418] font-bold" : "text-slate-400 hover:text-[#162418]"}`}
              >
                {tab.label}
                {activeFilter === tab.id && <div className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#2b4c2f]" />}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 pt-4">
            {filteredItems.map((item, index) => (
              <div 
                key={index}
                onClick={() => setLightboxImage(item.src)}
                className="group relative bg-[#162418]/5 border border-[#162418]/10 rounded-3xl overflow-hidden shadow-md cursor-pointer aspect-square transition-all duration-500 hover:shadow-xl hover:border-[#2b4c2f]/30"
              >
                <img 
                  src={item.src} 
                  alt={item.alt} 
                  className="w-full h-full object-cover grayscale-0 brightness-100 transition-all duration-700 hover:grayscale hover:brightness-95 hover:contrast-115 group-hover:scale-105" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#122214]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end pointer-events-none">
                  <span className="text-[10px] uppercase tracking-widest text-[#d4ff3a] font-mono font-bold">{item.category}</span>
                  <p className="text-white text-xs font-luxury font-medium italic mt-1 tracking-wide">{item.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightboxImage && (
        <div className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4 backdrop-blur-md transition-all duration-300" onClick={() => setLightboxImage(null)}>
          <button className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors p-2 text-3xl font-mono" onClick={() => setLightboxImage(null)}>×</button>
          <div className="max-w-5xl max-h-[85vh] relative" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxImage} alt="Expanded Expanded Presentation Layout" className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl border border-white/10" />
            <p className="text-center font-luxury italic text-sm text-slate-400 mt-4 tracking-wide">{galleryItems.find(item => item.src === lightboxImage)?.alt}</p>
          </div>
        </div>
      )}

      <footer className="bg-[#122214] text-center py-16 text-[10px] font-mono uppercase tracking-widest text-[#a1bfa3]/30 relative z-10">© {new Date().getFullYear()} MSSA ACADEMY LABS. EVERY RESOURCE INDEXED PROPERLY.</footer>
    </main>
  );
}