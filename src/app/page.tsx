"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import { galleryItems } from "../galleryData"; 

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const carouselImages = galleryItems
    .filter(item => item.src !== "image1.png")
    .slice(0, 4);

  // RESTORED GOOGLE REVIEWS INDEX MATRIX
  const googleReviews = [
    {
      name: "Rithik Chandra",
      role: "Verified Google Review",
      text: "If you wanna learn a new sport and interested in shooting this is the place to be. The instructor is knowledgeable and patient which is helpful. Visit this place and hit a bullseye 🎯"
    },
    {
      name: "Divya",
      role: "Verified Google Review",
      text: "This place is one of the best in Mysore to learn shooting. They have amazing equipments and well trained professionals who are real experts."
    },
    {
      name: "Saravana Prasanth",
      role: "Verified Google Review",
      text: "It was a fun filled experience to shoot. I totally enjoyed it. Moreover the trainer taught us everything and was friendly too"
    },
    {
      name: "Tejas Gagan",
      role: "Local Guide Review",
      text: "Best place to learn shooting..very friendly and dedicated training"
    },
    {
      name: "Adithya Gummaraju",
      role: "Verified Google Review",
      text: "Good experience...well maintained and systematic coaching"
    },
    {
      name: "Prashanth Shivaraj",
      role: "Local Guide Review",
      text: "Nice equipments. Expert professionals."
    }
  ];

  // EXPANDED 5-QUESTION TECHNICAL FAQ REGISTRY
  const faqs = [
    {
      q: "Do I need to own my own rifle or pistol to join?",
      a: "No. MSSA provides full equipment allocation including top-tier match air weapons, targets, pellets, and safety gear for all walk-in sessions and foundational student modules."
    },
    {
      q: "What is the age requirement for training at the academy?",
      a: "We welcome shooters from 10 years of age and above. There is absolutely no maximum age limit. Our structured blueprints are customized to fit both young students building basic motor skills and adults exploring competitive or recreational disciplines."
    },
    {
      q: "How do I book an introductory lane session?",
      a: "You can book a slot instantly by tapping our 'Book a Training Slot' buttons, filling out the quick query desk form, or dialing our helpline directly at +91 88844 45707."
    },
    {
      q: "What is the primary difference between Air Rifle and Air Pistol paths?",
      a: "Air Rifle training emphasizes absolute structural stability using a specialized support stance, while Air Pistol focus targets single-handed muscle endurance, precision alignment, and highly isolated trigger mechanics. Both disciplines train on our 10m electronic target system."
    },
    {
      q: "Are the training hours flexible for working professionals and students?",
      a: "Yes. Our standard weekday slots run in the evening from 16:00 to 20:30, making it convenient to practice after school or office hours. We also offer morning windows on Sundays from 10:00 to 13:30."
    }
  ];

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
          <Link href="#" className="flex items-center gap-4 group">
            <div className="h-14 w-16 overflow-hidden rounded-full bg-white border border-[#233825]/40 shrink-0 flex items-center justify-center shadow-xl">
              <img src="/mssa-logo.jpeg.jpeg" alt="MSSA Logo" className="h-full w-full object-cover scale-105" />
            </div>
            <div className="flex flex-col justify-center font-serif">
              <span className="font-black font-space tracking-tighter text-3xl uppercase leading-none text-[#d4ff3a]">MSSA</span>
              <span className="text-[11px] font-extrabold font-serif tracking-widest uppercase text-[#e3ece4]/80 mt-1 hidden sm:inline">Mysore Sports Shooting Academy</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8 text-sm font-serif font-medium tracking-wide text-[#e3ece4]/90 font-luxury">
            <Link href="/about" className="hover:text-[#d4ff3a] transition-all duration-300 italic">About Us</Link>
            <Link href="/gallery" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Gallery</Link>
            <Link href="/blueprint" className="hover:text-[#d4ff3a] transition-all duration-300 italic">The Program Blueprint</Link>
            <Link href="/location" className="hover:text-[#d4ff3a] transition-all duration-300 italic">Location</Link>
            <Link href="/contact" className="rounded-full bg-[#d4ff3a] px-6 py-2 text-[#152216] font-bold tracking-wide hover:bg-white transition-all duration-300 shadow-lg italic">Contact Us ↗</Link>
          </div>
        </div>
      </nav>

      {/* BLOCK 1: HERO CONTAINER */}
      <section className="relative min-h-screen flex flex-col justify-center pt-28 px-4 overflow-hidden bg-[#1c3320]">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#3d6e46] opacity-60 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#234028] opacity-70 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] shadow-2xl p-8 sm:p-12 lg:p-16 my-12 animate-fade-in-up">
          <div className="space-y-12">
            <div className="w-full">
              <h2 className="text-5xl sm:text-7xl lg:text-[7.8rem] font-black tracking-tighter uppercase text-[#d4ff3a] leading-[0.82] font-space">
                MYSURU'S PREMIER <br />
                <span className="text-white whitespace-nowrap">CHAMPIONSHIP</span> <br />
                RANGE.
              </h2>
            </div>

            <div className="flex flex-wrap gap-4 text-xs font-serif font-italic text-[#d4ff3a] tracking-widest uppercase font-sans">
              <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">[ 10m Electronic Lanes ]</span>
              <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">[ Excellent Coaching ]</span>
              <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">[ Complete Equipment Provided ]</span>
            </div>

            <div className="grid gap-12 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="max-w-xl text-lg sm:text-xl text-[#c5dac7] font-serif font-luxury italic leading-relaxed tracking-wide">
                  Home of the State Championship Rolling Trophy Winners. Cultivating Olympic-level athletes in 10m Air Rifle and Pistol shooting. 
                </p>
                <div className="pt-2">
                  <Link href="/contact" className="inline-flex items-center gap-4 bg-[#d4ff3a] text-[#152216] font-serif font-bold text-sm tracking-wide px-10 py-4 rounded-full hover:bg-white transition-all duration-300 shadow-xl font-luxury italic">
                    Book a Training Slot &rarr;
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 group">
                <div className="aspect-[16/10] w-full bg-[#162418]/60 border border-white/10 overflow-hidden rounded-3xl shadow-2xl backdrop-blur-md">
                  <img src="image1.png" alt="Academy Range Arena" className="h-full w-full object-cover opacity-90 contrast-115 transition-all duration-700 group-hover:scale-105" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 2: THE ACADEMY PROFILE */}
      <section className="bg-[#122214] text-[#e3ece4] border-y border-[#1a301d] py-32 shadow-2xl relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid gap-16 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 grid grid-cols-12 gap-4 relative">
            <div className="col-span-8 aspect-square bg-[#192f1b] border border-white/5 relative overflow-hidden rounded-3xl shadow-xl">
              <img src="image2.jpeg" alt="Range Interior" className="w-full h-full object-cover contrast-115" onError={(e)=>e.currentTarget.style.display='none'}/>
            </div>
            <div className="col-span-7 col-start-5 -mt-24 aspect-[4/5] bg-[#0e160f] border border-white/5 relative overflow-hidden shadow-2xl rounded-3xl">
              <img src="image3.jpeg" alt="Athletes" className="w-full h-full object-cover" onError={(e)=>e.currentTarget.style.display='none'}/>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 lg:pl-8">
            <h3 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase text-white leading-none font-space">From First Shot<br />To The Nationals.</h3>
            <div className="text-[#c5dac7] max-w-xl text-base font-serif sm:text-lg font-luxury leading-relaxed space-y-4">
              <p>Every great shooter starts the exact same way, learning how to stand, how to breathe, and how to hold a sight steady. At Mysore Sports Shooting Academy, we take that first day seriously, whether you are picking up a rifle for the very first time or tuning your stance for a state match.</p>
              <p>We don't build champions overnight, we build them through discipline, absolute focus, and lane time. Our indoor 10-meter range in Jayalakshmipuram is fully equipped with international-standard electronic targets, giving our shooters the exact tracking and precision metrics they need to compete on a serious level.</p>
              <p>The system works because our coaches are out on the lanes every single day, pushing for consistency. From local walk-ins exploring the sport to prominent national circuit marksmen, MSSA is where Mysuru’s shooters put in the work to stand on the national podium.</p>
            </div>
            <div className="pt-4">
              <Link href="/about" className="inline-flex items-center gap-3 text-base font-bold font-serif tracking-wide text-[#d4ff3a] hover:text-white transition-all duration-200 group border-b-2 border-[#d4ff3a]/20 pb-1 hover:border-white font-luxury italic">Read Full Academy Profile &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 3: GALLERY OVERVIEW SWIPER */}
      <section className="bg-[#1c3320] py-24 relative z-10 border-b border-[#1a301d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 space-y-2">
            {/* UPDATED: Simplified text context heading */}
            <h3 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-white leading-none font-space">A Glimpse Inside Our Range</h3>
          </div>
          <div className="relative group rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl cursor-pointer">
            <Link href="/gallery">
              <Swiper
                modules={[Navigation, Pagination, Autoplay, EffectFade]}
                effect={"fade"}
                spaceBetween={0}
                slidesPerView={1}
                navigation={{ nextEl: ".swiper-button-next-custom", prevEl: ".swiper-button-prev-custom" }}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop={true}
                className="h-[60vh]"
              >
                {carouselImages.map((image, index) => (
                  <SwiperSlide key={index}>
                    <img src={image.src} alt={image.alt} className="w-full h-full object-cover opacity-95 transition-transform duration-700 scale-100 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-10 left-10 z-10">
                        <p className="text-sm font-bold uppercase tracking-widest text-[#d4ff3a] font-luxury italic">{image.alt}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Link>
            <div className="swiper-button-prev-custom absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#d4ff3a] hover:text-[#152216]">&larr;</div>
            <div className="swiper-button-next-custom absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#d4ff3a] hover:text-[#152216]">&rarr;</div>
          </div>
        </div>
      </section>

      {/* BLOCK 4: RESTORED ANIMATED CAROUSEL FOR REVIEWS */}
      <section className="bg-[#122214] text-[#e3ece4] py-32 relative z-10 overflow-hidden border-b border-[#1a301d]">
        <div className="max-w-5xl mx-auto px-6 relative">
          <div className="text-center space-y-2 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic"></span>
            <h3 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase text-white font-space">Google Reviews</h3>
          </div>

          <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.02] backdrop-blur-md p-8 sm:p-16 shadow-2xl">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={{ nextEl: ".review-next", prevEl: ".review-prev" }}
              pagination={{ clickable: true }}
              autoplay={{ delay: 6000, disableOnInteraction: false }}
              loop={true}
              className="w-full"
            >
              {googleReviews.map((review, idx) => (
                <SwiperSlide key={idx} className="pb-8">
                  <div className="space-y-6 text-center max-w-3xl mx-auto">
                    <div className="flex justify-center gap-1 text-[#d4ff3a] text-lg">★★★★★</div>
                    <p className="text-xl sm:text-2xl font-serif italic text-[#c5dac7] leading-relaxed">
                      "{review.text}"
                    </p>
                    <div className="space-y-1 pt-2">
                      <h5 className="text-sm font-bold uppercase tracking-wider font-space text-white">{review.name}</h5>
                      <p className="text-xs font-medium text-[#a1bfa3] font-luxury italic">{review.role}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <button className="review-prev absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#d4ff3a] hover:border-[#d4ff3a] transition-all bg-[#122214]/50 backdrop-blur-sm">&larr;</button>
            <button className="review-next absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-[#d4ff3a] hover:border-[#d4ff3a] transition-all bg-[#122214]/50 backdrop-blur-sm">&rarr;</button>
          </div>
        </div>
      </section>

      {/* BLOCK 5: FAQ UPGRADED TO DEEP GREEN HERO POSTURE COMPLEX */}
      <section className="relative py-32 overflow-hidden bg-[#1c3320] text-white border-b border-[#1a301d] z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#3d6e46] opacity-40 blur-[100px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="text-center space-y-2 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4ff3a] block font-luxury italic"></span>
            {/* UPDATED: Simplified text context heading */}
            <h3 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase text-white font-space">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl overflow-hidden transition-all duration-300 shadow-xl">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)} 
                  className="w-full flex justify-between items-center p-6 text-left text-white font-bold font-luxury text-lg sm:text-xl transition-colors hover:text-[#d4ff3a]"
                >
                  <span className="italic">{faq.q}</span>
                  <span className="text-xl font-mono text-[#d4ff3a] ml-4 shrink-0">{openFaq === idx ? "−" : "+"}</span>
                </button>
                <div className={`transition-all duration-300 ease-in-out font-luxury text-[#c5dac7] text-base leading-relaxed overflow-hidden ${openFaq === idx ? "max-h-40 p-6 pt-0 border-t border-white/10 opacity-100" : "max-h-0 opacity-0"}`}>
                  <p className="italic">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 6: BRIGHT IVORY CONTRAST PANEL FOR CONTACT DESK */}
      <section className="bg-[#f4f7f4] py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="p-10 rounded-[2.5rem] border border-[#162418]/10 bg-white shadow-xl max-w-5xl mx-auto space-y-8">
            <div className="space-y-2 border-b border-slate-100 pb-4">
              {/* UPDATED: Simplified text context heading */}
              <h4 className="text-3xl font-black tracking-tight uppercase text-[#162418] font-space">Get in Touch with Us</h4>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 pt-2 font-luxury italic">
              <a href="tel:+918884445707" className="flex items-center gap-5 text-[#162418] hover:text-[#2b4c2f] transition-all group">
                <div className="bg-[#162418] text-[#d4ff3a] h-14 w-14 rounded-full flex items-center justify-center shadow-md group-hover:bg-[#2b4c2f] transition-colors shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.622s.593-5.623 5.623-5.623a.75.75 0 0 1 .728.533l1.14 3.424a.75.75 0 0 1-.418.877l-1.391.696a11.414 11.414 0 0 0 5.65 5.65l.696-1.391a.75.75 0 0 1 .877-.418l3.423 1.14a.75.75 0 0 1 .533.727c0 5.03-5.623 5.623-5.623 5.623a11.026 11.026 0 0 1-11.233-11.233Z" /></svg>
                </div>
                <div>
                  <p className="text-[15px] uppercase text-slate-400 font-serif font-extrabold tracking-widest not-italic">Phone</p>
                  <p className="font-mono text-xl font-bold mt-1 tracking-tight text-slate-800 alignment-lining-nums tabular-nums not-italic">+91 88844 45707</p>
                </div>
              </a>
              <a href="mailto:mysoresportsshootingacademy@gmail.com" className="flex items-center gap-5 text-[#162418] hover:text-[#2b4c2f] transition-all group">
                <div className="bg-[#162418] text-[#d4ff3a] h-14 w-14 rounded-full flex items-center justify-center shadow-md group-hover:bg-[#2b4c2f] transition-colors shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[15px] uppercase text-slate-400 font-sans font-extrabold tracking-widest not-italic">EMail</p>
                  <p className="text-base sm:text-lg font-bold mt-1 font-serif text-slate-800 font-mono tracking-tight truncate not-italic">mysoresportsshootingacademy@gmail.com</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#122214] text-center py-16 text-[10px] font-mono uppercase tracking-widest text-[#a1bfa3]/30 relative z-10">© {new Date().getFullYear()} MSSA ACADEMY LABS. EVERY COMPONENT STRUCTURED FOR RIGID CLARITY.</footer>
    </main>
  );
}