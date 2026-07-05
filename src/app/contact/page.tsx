"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Contact() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    track: "walk-in",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Action framework for form deployment
    setSubmitted(true);
  };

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
            <Link href="/gallery" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Gallery</Link>
            <Link href="/blueprint" className="hover:text-[#d4ff3a] transition-all duration-300 italic">The Program Blueprint</Link>
            <Link href="/location" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Location</Link>
          </div>
        </div>
      </nav>

      {/* BLOCK 1: FROSTED GLASS HEADER BLOCK */}
      <section className="relative min-h-[55vh] flex flex-col justify-center pt-36 px-4 overflow-hidden bg-[#1c3320]">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#3d6e46] opacity-60 blur-[100px]" />
        
        <div className="relative z-10 mx-auto max-w-7xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] shadow-2xl p-8 sm:p-12 lg:p-16 my-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic"></span>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase text-white font-space leading-[0.9]">
            Secure Your Lane Slot
          </h1>
          <p className="text-base sm:text-xl text-[#c5dac7] font-luxury italic max-w-2xl mx-auto pt-2">
            Submit your parameters below. Our range control staff will process your booking registry and calibrate your onboarding time.
          </p>
        </div>
      </section>

      {/* BLOCK 2: INTERACTIVE CONTACT HUB SPLIT */}
      <section className="bg-[#f4f7f4] py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-12 items-start">
          
          {/* Left: Quick Channels Info Display */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 bg-white border border-[#162418]/10 rounded-[2rem] shadow-lg space-y-6">
              <h3 className="text-xl font-black uppercase text-[#162418] font-space tracking-tight">Direct Desk Channels</h3>
              
              <div className="space-y-4 font-luxury italic text-slate-600 text-sm">
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-sans font-bold text-slate-400 not-italic">Telephone Registry</p>
                  <a href="tel:+918884445707" className="text-base font-bold text-[#162418] font-mono not-italic block mt-1 hover:text-[#2b4c2f] transition-colors">+91 88844 45707</a>
                </div>
                
                <div className="pt-2">
                  <p className="text-[10px] uppercase tracking-widest font-sans font-bold text-slate-400 not-italic">Electronic Mail</p>
                  <a href="mailto:mysoresportsshootingacademy@gmail.com" className="text-sm font-bold text-[#162418] font-mono not-italic block mt-1 hover:text-[#2b4c2f] transition-all truncate">mysoresportsshootingacademy@gmail.com</a>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <p className="text-[10px] uppercase tracking-widest font-sans font-bold text-slate-400 not-italic">Physical Arena Coordinates</p>
                  <p className="mt-1 leading-relaxed text-xs">Main Road, Jayalakshmipuram, Mysuru, Karnataka 570012</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Premium Dynamic Intake Form */}
          <div className="lg:col-span-8 bg-white border border-[#162418]/10 rounded-[2.5rem] p-8 sm:p-12 shadow-xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="h-16 w-16 bg-[#162418] text-[#d4ff3a] rounded-full flex items-center justify-center text-2xl mx-auto shadow-md">✓</div>
                <h3 className="text-2xl font-black uppercase text-[#162418] font-space tracking-tight">Registry Received</h3>
                <p className="font-luxury italic text-slate-600 max-w-sm mx-auto text-sm">Our range officers are processing your registration track. Expect onboarding contact parameters shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-luxury italic text-slate-700">
                
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-xs font-sans font-bold uppercase text-slate-400 tracking-wider not-italic">Your Full Name *</label>
                    <input 
                      type="text" required 
                      placeholder="e.g. Preeth Appaiah"
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:border-[#162418] focus:ring-0 outline-none transition-all text-sm not-italic bg-[#f4f7f4]/40"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-sans font-bold uppercase text-slate-400 tracking-wider not-italic">Contact Phone *</label>
                    <input 
                      type="tel" required 
                      placeholder="e.g. +91 98844 XXXXX"
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:border-[#162418] focus:ring-0 outline-none transition-all text-sm not-italic bg-[#f4f7f4]/40"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-xs font-sans font-bold uppercase text-slate-400 tracking-wider not-italic">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="e.g. shooter@circuit.com"
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:border-[#162418] focus:ring-0 outline-none transition-all text-sm not-italic bg-[#f4f7f4]/40"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-sans font-bold uppercase text-slate-400 tracking-wider not-italic">Selected Training Track *</label>
                    <select 
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:border-[#162418] focus:ring-0 outline-none transition-all text-sm not-italic bg-[#f4f7f4]/40 appearance-none cursor-pointer"
                      value={formData.track}
                      onChange={(e) => setFormData({...formData, track: e.target.value})}
                    >
                      <option value="walk-in">Track 01: Walk-In Trial Slot</option>
                      <option value="foundation">Track 02: 1-Month Foundation Modality</option>
                      <option value="advanced">Track 03: Advanced Tournament Matrix Review</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-sans font-bold uppercase text-slate-400 tracking-wider not-italic">Additional Requirements / Notes</label>
                  <textarea 
                    rows={4}
                    placeholder="Provide details about previous shooting experience or date/time preferences..."
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-[#162418] focus:ring-0 outline-none transition-all text-sm not-italic bg-[#f4f7f4]/40 resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 bg-[#162418] text-[#d4ff3a] uppercase font-sans font-bold tracking-widest text-xs rounded-xl hover:bg-[#2b4c2f] hover:text-white transition-all shadow-md not-italic"
                >
                  Submit Registration Request ↗
                </button>

              </form>
            )}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#122214] text-center py-16 text-[10px] font-mono uppercase tracking-widest text-[#a1bfa3]/30 relative z-10">
        © {new Date().getFullYear()} MSSA ACADEMY LABS. TRANSMISSION SCHEMATICS COMPLETELY VERIFIED.
      </footer>

    </main>
  );
}