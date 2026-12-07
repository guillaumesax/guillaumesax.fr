/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from "react";
import { 
  Heart, 
  Flame, 
  Speaker, 
  ShieldCheck, 
  Check, 
  MapPin, 
  UserCheck, 
  Table, 
  CloudSun, 
  Zap, 
  Coffee, 
  MessageSquare, 
  Sliders, 
  Music4, 
  Users, 
  CheckCircle2, 
  Lock, 
  ChevronRight
} from "lucide-react";

import { FORMULES, CE_QUI_EST_INCLUS, REQUIREMENTS, COMMENT_CA_SE_PASSE } from "./data";
import type { SimulationDetails } from "./types";
import BudgetSimulator from "./components/BudgetSimulator";
import TestimonialCarousel from "./components/TestimonialCarousel";
import ContactForm from "./components/ContactForm";
import studioPortrait from "./assets/studio.jpeg";
import heroPortrait from "./assets/hero.jpeg";


export default function App() {
  const [totalPrice, setTotalPrice] = useState(1190);
  const [simulationDetails, setSimulationDetails] = useState<SimulationDetails | null>(null);

  // Smooth scroll helper
  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSimulatedSelection = useCallback((total: number, details: SimulationDetails) => {
    setTotalPrice(total);
    setSimulationDetails(details);
  }, []);

  return (
    <div id="private-portal-wrapper" className="min-h-screen bg-[#FAF8F5] text-[#1D1B19] font-sans antialiased selection:bg-gold-200 selection:text-charcoal-950">
      
      {/* 1. VIP Private Access Header */}
      <div id="vip-private-header" className="bg-[#FAF8F5]/80 border-b border-[#1D1B19]/10 py-3.5 px-4 md:px-6 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-gold-500" />
            <span className="text-[10px] font-mono tracking-[0.2em] text-[#1D1B19] uppercase font-semibold">
              Private Wedding Portfolio • Guillaume Sax
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden md:inline-block text-[10px] font-mono text-[#1D1B19]/40">
              Portfolio & pricing
            </span>
            <button
              id="top-nav-cta-btn"
              onClick={() => scrollToId("simulator-root")}
              className="text-xs font-mono text-gold-505 border-b border-gold-400/30 hover:border-gold-500 transition-colors py-0.5 cursor-pointer"
            >
              Choose your package
            </button>
          </div>

        </div>
      </div>

      {/* 2. Hero Section */}
      <header id="hero-section" className="relative min-h-[82vh] flex items-center justify-center overflow-hidden py-16 md:py-24 border-b border-[#1D1B19]/10 bg-[#FCFAF7] editorial-grid">
        
        {/* Decorative subtle linen shade */}
        <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[40vw] h-[40vw] rounded-full bg-gold-100/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[35vw] h-[35vw] rounded-full bg-cream-200/20 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 w-full">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            
            <div className="space-y-4">
              <span className="inline-block text-[10px] uppercase font-mono tracking-[0.25em] text-gold-600 border border-gold-300/35 bg-gold-50/50 px-3.5 py-1">
                Elegant & Tailor-Made
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-light text-[#1D1B19] tracking-tight leading-tight font-serif">
                Wedding packages
              </h1>
              <p className="text-lg md:text-xl xl:text-[17px] xl:whitespace-nowrap xl:max-w-none font-serif text-[#1D1B19]/75 italic leading-relaxed max-w-2xl font-light">
                “Elegant, vibrant live music for the moments that matter.”
              </p>
            </div>

            <p className="text-sm md:text-base text-charcoal-700 leading-relaxed max-w-2xl font-light font-sans">
              Every wedding is unique. From a relaxed drinks reception to an uplifting evening party and a meaningful ceremony moment, choose the live saxophone experience that suits your day. We will shape the music together around your venue, schedule and favourite songs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="hero-primary-btn"
                onClick={() => scrollToId("contact-section")}
                className="py-4 px-8 rounded-none bg-[#1D1B19] text-cream-50 font-sans font-medium text-xs uppercase tracking-[0.2em] hover:bg-gold-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                Request a tailored quote <ChevronRight className="h-4 w-4" />
              </button>
              
              <button
                id="hero-secondary-btn"
                onClick={() => scrollToId("formulas-section")}
                className="py-4 px-8 rounded-none bg-transparent hover:bg-charcoal-900/5 border border-charcoal-900 text-[#1D1B19] font-sans font-medium text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                Explore the packages
              </button>
            </div>

          </div>

          {/* Hero Right Media (High quality generated photograph of Guillaume) */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-charcoal-900 border border-charcoal-900/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] group">
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent opacity-80 z-10"></div>
              
              <img
                src={heroPortrait}
                alt="Guillaume Sax performing live at a wedding"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 object-[center_30%]"
              />

              {/* absolute image caption overlay */}
              <div className="absolute bottom-6 left-6 right-6 z-20 text-left">
                <span className="text-[10px] font-mono tracking-[0.15em] text-gold-200 uppercase block mb-1">Guillaume Sax • Live Saxophone</span>
                <p className="text-sm text-white/90 font-serif italic font-light">Making every moment memorable through music</p>
              </div>
            </div>

            {/* small floating indicator */}
            <div className="absolute -top-4 -right-4 bg-[#FAF8F5] border border-[#1D1B19]/10 p-3 rounded-none shadow-xl z-20 hidden sm:flex items-center gap-2.5">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[9px] font-mono tracking-widest uppercase text-charcoal-800 font-semibold">Booking for 2027</span>
            </div>
          </div>

        </div>
      </header>

      {/* 3. Introduction section with transparent criteria explaining devis */}
      <section id="introduction-section" className="py-20 bg-cream-50/50 relative border-b border-charcoal-900/10">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-gold-600 block">Clarity & Peace of Mind</span>
          <h2 className="text-2xl md:text-3xl font-serif text-charcoal-900 font-light">Clear pricing, tailored to your celebration</h2>
          
          <div className="text-sm md:text-base text-charcoal-700 leading-relaxed space-y-5 max-w-3xl mx-auto text-center font-serif py-1.5 px-4 font-light">
            <p>
              All prices below are starting prices. Travel expenses are additional and will be confirmed in your personalised quote.
            </p>
            <p>
              Your personalised quote takes into account <strong className="text-charcoal-900">your date, venue, performance duration, sound requirements and coordination with your suppliers</strong> (DJ, celebrant, caterer or wedding planner), together with <strong className="text-charcoal-900">travel arrangements</strong>.
            </p>
          </div>

          <p className="text-xs font-mono text-charcoal-700/60 italic flex items-center justify-center gap-2 pt-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> Every booking includes a written contract and professional liability insurance.
          </p>
        </div>
      </section>

      {/* 4. Formulas Cards Section */}
      <section id="formulas-section" className="py-20 md:py-28 max-w-7xl mx-auto px-4 md:px-8 space-y-16">
        
        {/* Section title header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-gold-600 block">Your Live Music Experience</span>
          <h2 className="text-3xl md:text-4xl font-serif text-charcoal-900 font-light tracking-tight">A package for every part of your day</h2>
          <p className="text-sm text-charcoal-700/70 max-w-2xl mx-auto font-light">
            Every package can be tailored to you. Travel expenses are additional.
          </p>
        </div>

        {/* Formules grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
          {FORMULES.map((formule) => {
            const isHighlighted = formule.highlighted;
            return (
              <div
                id={`formule-card-${formule.id}`}
                key={formule.id}
                className={`flex flex-col justify-between rounded-sm p-6 lg:p-8 border transition-all duration-300 relative group h-full ${
                  isHighlighted
                    ? "bg-white border-gold-300/40 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1"
                    : "bg-white/65 border-charcoal-900/10 hover:border-charcoal-900/30 shadow-sm hover:-translate-y-0.5"
                }`}
              >
                {/* Visual badge highlight */}
                {formule.badge && (
                  <span className={`absolute -top-3 left-6 font-mono text-[9px] uppercase font-bold tracking-widest px-3 py-1 bg-white border text-charcoal-900 rounded-sm ${
                    isHighlighted ? "bg-amber-50/50 shadow-sm border-gold-300/40 text-gold-700" : "border-charcoal-900/10"
                  }`}>
                    {formule.badge}
                  </span>
                )}

                <div>
                  <div className="space-y-2 mt-2">
                    <h3 className="font-serif text-2xl text-[#1D1B19] tracking-tight font-normal">{formule.name}</h3>
                    <p className="text-xs text-charcoal-700 leading-relaxed font-light min-h-[40px]">
                      {formule.description}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="my-8 pb-6 border-b border-charcoal-900/10 flex items-baseline gap-2">
                    <span className="text-xs font-mono text-charcoal-800/40">From</span>
                    <span className="text-3xl lg:text-4xl font-serif text-[#1D1B19] font-medium">
                      {formule.price} € <span className="text-sm font-sans text-charcoal-800/40 font-normal">incl. tax</span>
                    </span>
                  </div>

                  {/* Bullet points inclusions */}
                  <ul className="space-y-3.5 pb-8 text-xs text-charcoal-800/80">
                    {formule.inclusions.map((inclusion, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start">
                        <Check className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-light">
                          {inclusion.startsWith("Your special moment!") ? (
                            <>
                              <strong className="font-semibold text-charcoal-900">
                                Your special moment!
                              </strong>{" "}
                              {inclusion.replace("Votre moment fort ! ", "")}
                            </>
                          ) : inclusion.startsWith("Evening party included") ? (
                            <>
                              <strong className="font-semibold text-charcoal-900">
                                Evening party included
                              </strong>{" "}
                              {inclusion.replace("Soirée incluse ", "")}
                            </>
                          ) : (
                            inclusion
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <button
                  id={`focus-sim-btn-${formule.id}`}
                  onClick={() => {
                    scrollToId("simulator-root");
                    // Trigger simulated change
                    const optBtn = document.getElementById(`sim-formula-btn-${formule.id}`);
                    if (optBtn) optBtn.click();
                  }}
                  className={`w-full py-3.5 rounded-none font-sans font-medium text-xs uppercase tracking-[0.15em] text-center transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                    isHighlighted
                      ? "bg-charcoal-900 text-cream-50 hover:bg-gold-500 hover:text-white"
                      : "bg-[#FCFAF7] hover:bg-charcoal-900/5 text-charcoal-950 border border-charcoal-900/15"
                  }`}
                >
                  Choose this package <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Virtual Acoustic Sound Showroom Section */}
      <section id="showroom-section" className="py-20 md:py-28 bg-[#1D1B19] relative border-y border-charcoal-950">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">

          <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 sm:grid-cols-[180px_1fr] md:gap-12 lg:grid-cols-[220px_1fr]">
            <figure className="group relative mx-auto aspect-[2/3] w-full max-w-[220px] overflow-hidden border border-white/10 bg-charcoal-950 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <img
                src={studioPortrait}
                alt="Studio portrait of Guillaume Sax with his saxophone"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-4 pt-12">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-gold-300">
                  Guillaume Sax • Live
                </span>
              </figcaption>
            </figure>

            <div className="space-y-3 text-center sm:text-left">
              <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-gold-400 block">Sounds & Atmospheres</span>
              <h2 className="text-3xl md:text-4xl font-serif text-white font-light tracking-tight">Live saxophone, your kind of atmosphere</h2>
              <p className="text-sm text-white/60 max-w-2xl font-light leading-relaxed">
                From mellow jazz to uplifting house, discover the musical moods we can bring to your celebration.
              </p>
              <a
                href="https://guillaumesax.fr/musiques-en"
                className="inline-flex items-center justify-center gap-2 border border-gold-400/50 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-gold-300 transition-colors hover:bg-gold-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300"
              >
                Explore the repertoire <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Dynamic Options & Extraneous Additions */}
      <section id="options-section" className="py-20 md:py-28 max-w-7xl mx-auto px-4 md:px-8 space-y-16">
        
        {/* Title */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-gold-600 block">Tailored to Your Day</span>
          <h2 className="text-3xl md:text-4xl font-serif text-charcoal-900 font-light tracking-tight">Make it your own</h2>
          <p className="text-sm text-charcoal-700/60 max-w-2xl mx-auto font-light font-sans">
            Your music can be personalised around your schedule. Any additional requests will be included in your tailored quote.
          </p>
        </div>

        {/* Options grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          
          {/* Option: Ceremonie */}
          <div className="bg-white border border-charcoal-900/10 rounded-none p-6 flex flex-col justify-between hover:border-charcoal-900/30 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 w-10 h-10 flex items-center justify-center bg-gold-50 text-gold-500 border border-gold-300/20">
                  <Heart className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-lg text-charcoal-900 font-medium">Ceremony & special moments</h3>
              </div>
              <p className="text-xs text-charcoal-700 leading-relaxed font-light font-sans">
                Live saxophone for your ceremony, entrance or another meaningful moment. One key moment is included in Prestige.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-charcoal-900/10 flex items-baseline justify-between">
              <span className="text-[9px] font-mono uppercase text-charcoal-800/40">Personalised quote</span>
              <span className="text-sm font-serif text-gold-600 font-medium">Included in Prestige</span>
            </div>
          </div>

          {/* Option: DJ Sax */}
          <div className="bg-white border border-charcoal-900/10 rounded-none p-6 flex flex-col justify-between hover:border-charcoal-900/30 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 w-10 h-10 flex items-center justify-center bg-gold-50 text-gold-500 border border-gold-300/20">
                  <Flame className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-lg text-charcoal-900 font-medium">Live saxophone with your DJ</h3>
              </div>
              <p className="text-xs text-charcoal-700 leading-relaxed font-light font-sans">
                An uplifting live saxophone performance alongside your DJ to bring the dancefloor to life. Evening party performance is included in Signature and Prestige.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-charcoal-900/10 flex items-baseline justify-between">
              <span className="text-[9px] font-mono uppercase text-charcoal-800/40">Personalised quote</span>
              <span className="text-sm font-serif text-gold-600 font-medium">Signature & Prestige</span>
            </div>
          </div>

          {/* Option: Sono autonome */}
          <div className="bg-white border border-charcoal-900/10 rounded-none p-6 flex flex-col justify-between hover:border-charcoal-900/30 transition-colors">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 w-10 h-10 flex items-center justify-center bg-gold-50 text-gold-500 border border-gold-300/20">
                  <Speaker className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-lg text-charcoal-900 font-medium">Sound setup</h3>
              </div>
              <p className="text-xs text-charcoal-700 leading-relaxed font-light font-sans">
                We will agree on the sound setup for your venue and the spaces used during your day. Additional equipment can be quoted where required.
              </p>
              <a
                href="https://guillaumesax.fr/technique-en"
                className="inline-flex items-center gap-2 text-xs font-medium text-gold-600 underline underline-offset-4 transition-colors hover:text-gold-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600"
              >
                View the technical requirements <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-6 pt-4 border-t border-charcoal-900/10 flex items-baseline justify-between">
              <span className="text-[9px] font-mono uppercase text-charcoal-800/40">Personalised quote</span>
              <span className="text-sm font-serif text-gold-600 font-medium">Quoted to suit your venue</span>
            </div>
          </div>



        </div>
      </section>

      {/* 7. What's Included grid section */}
      <section id="included-experience" className="py-20 md:py-28 bg-cream-50/50 relative border-y border-charcoal-900/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
          
          <div className="text-center space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-gold-600 block">Our Promise</span>
            <h2 className="text-3xl md:text-4xl font-serif text-charcoal-900 font-light tracking-tight">Included in your experience</h2>
            <p className="text-sm text-charcoal-700/60 max-w-2xl mx-auto font-light">
              Careful preparation, thoughtful coordination and music chosen for you, from our first conversation to the final note.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {CE_QUI_EST_INCLUS.map((inc, i) => {
              // Map simple icons manually safely
              return (
                <div key={i} className="flex gap-4 items-start">
                  <div className="p-2 bg-white border border-charcoal-900/10 text-gold-650 rounded-none shrink-0 w-11 h-11 flex items-center justify-center shadow-sm">
                    {i === 0 ? <MessageSquare className="h-5 w-5 text-gold-500" /> :
                     i === 1 ? <Sliders className="h-5 w-5 text-gold-500" /> :
                     i === 2 ? <Music4 className="h-5 w-5 text-gold-500" /> :
                     i === 3 ? <Users className="h-5 w-5 text-gold-500" /> :
                     i === 4 ? <CheckCircle2 className="h-5 w-5 text-gold-500" /> :
                     <ShieldCheck className="h-5 w-5 text-gold-500" />}
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-sans font-medium text-charcoal-900 text-sm">{inc.title}</h4>
                    <p className="text-xs text-charcoal-700 leading-relaxed font-light">{inc.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. Technical requirements (from page 4/5 of PDF) */}
      <section id="technical-requirements" className="py-20 md:py-28 max-w-7xl mx-auto px-4 md:px-8 space-y-16">
        
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-gold-600 block">Practical Details</span>
          <h2 className="text-3xl md:text-4xl font-serif text-charcoal-900 font-light tracking-tight">What I need at your venue</h2>
          <p className="text-sm text-charcoal-700/65 max-w-2xl mx-auto font-light">
            A few simple arrangements help everything run smoothly and ensure the best possible sound.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {REQUIREMENTS.map((req, i) => {
            return (
              <div key={i} className="bg-white border border-charcoal-900/10 rounded-none p-6 space-y-3.5 hover:border-charcoal-900/30 transition-colors">
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-none bg-[#FCFAF7] border border-charcoal-900/5 text-gold-500 shadow-sm">
                    {req.icon === "MapPin" ? <MapPin className="h-4 w-4" /> :
                     req.icon === "UserCheck" ? <UserCheck className="h-4 w-4" /> :
                     req.icon === "Table" ? <Table className="h-4 w-4" /> :
                     req.icon === "CloudSun" ? <CloudSun className="h-4 w-4" /> :
                     req.icon === "Zap" ? <Zap className="h-4 w-4" /> :
                     <Coffee className="h-4 w-4" />}
                  </span>
                  <h4 className="font-sans font-medium text-charcoal-900 text-sm">{req.label}</h4>
                </div>
                <p className="text-xs text-charcoal-700 leading-relaxed font-light font-sans">{req.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Booking process "Comment ça se passe ?" (3 steps) */}
      <section id="booking-process" className="py-20 md:py-28 bg-[#F5EFEB] relative border-y border-charcoal-900/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
          <div className="space-y-3 text-center">
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-gold-600 block">Planning Your Celebration</span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#1D1B19] font-light tracking-tight">How to book your wedding music</h2>
            <p className="text-sm text-charcoal-700/65 max-w-2xl mx-auto font-light leading-relaxed">
              We will plan your wedding music together, one step at a time.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 pt-4 md:grid-cols-3">
            {COMMENT_CA_SE_PASSE.map((step, idx) => {
              return (
                <div key={idx} className="space-y-4 relative z-10 text-left bg-white/20 border border-[#1D1B19]/5 p-6 rounded-none">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-5xl font-light text-gold-500 opacity-80">
                      {step.step}
                    </span>
                    <h4 className="font-serif text-lg text-charcoal-900 font-medium">
                      {step.title}
                    </h4>
                  </div>
                  <p className="text-xs text-charcoal-700 leading-relaxed max-w-sm font-light">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Client Testimonials Carousel */}
      <section id="testimonials-section" className="py-20 md:py-28 bg-cream-50 border-t border-charcoal-900/10 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
          
          <div className="text-center space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-gold-600 block">Kind Words</span>
            <h2 className="text-3xl md:text-4xl font-serif text-charcoal-900 font-light tracking-tight">What couples say</h2>
            <p className="text-sm text-charcoal-700/60 max-w-2xl mx-auto font-light">
              A few words from couples who chose Guillaume Sax for their wedding.
            </p>
          </div>

          <TestimonialCarousel />

        </div>
      </section>

      {/* 11. Interactive Estimate Simulator & Contact Form Section */}
      <section id="contact-section" className="py-20 md:py-28 bg-[#1D1B19] px-4 md:px-8 relative border-t border-charcoal-950">
        
        {/* Decorative blur backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-gold-400/5 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          
          <div className="text-center space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-gold-400 block">Your Wedding</span>
            <h2 className="text-3xl md:text-4xl font-serif text-white font-light tracking-tight">Choose your package and get in touch</h2>
            <p className="text-sm text-white/60 max-w-2xl mx-auto font-light font-sans">
              Choose a package and share your wedding plans. The estimate below excludes travel expenses, which will be added to your personalised quote.
            </p>
          </div>

          {/* Interactive Calculator step */}
          <BudgetSimulator 
            onSelectionChange={handleSimulatedSelection} 
            onGoToContact={() => scrollToId("contact-form-root")}
          />

          {/* Separation indicator */}
          <div id="contact-form-root" className="pt-8 border-t border-white/5">
            <ContactForm 
              totalPrice={totalPrice} 
              simulationDetails={simulationDetails}
            />
          </div>

        </div>
      </section>

      {/* 13. Minimal Luxury Footer */}
      <footer id="portal-footer" className="bg-[#FAF8F5] border-t border-[#1D1B19]/10 py-16 px-4 text-center">
        <div className="max-w-7xl mx-auto space-y-6">
          
          <div className="space-y-2">
            <h3 className="font-serif text-xl tracking-[0.15em] text-[#1D1B19] uppercase font-light">Guillaume Sax</h3>
            <p className="text-[9px] font-mono tracking-[0.2em] text-gold-600 uppercase font-bold">
              For an Unforgettable Wedding
            </p>
          </div>

          <p className="text-xs text-[#1D1B19]/50 max-w-md mx-auto font-light font-sans">
            Wedding packages and indicative pricing • A personalised live music experience.
          </p>

          <div className="flex justify-center gap-6 text-[9px] font-mono text-[#1D1B19]/40 pt-4">
            <span>© {new Date().getFullYear()} Guillaume Sax. All rights reserved.</span>
            <span>•</span>
            <span>SIRET : 819 503 434 00030</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
