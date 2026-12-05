/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { TESTIMONIALS } from "../data";
import { ChevronLeft, ChevronRight, Star, MessageSquare } from "lucide-react";

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  // Auto-play the testimonial slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000); // changes every 7s
    return () => clearInterval(timer);
  }, []);

  const active = TESTIMONIALS[currentIndex];

  return (
    <div id="testimonial-carousel-root" className="relative max-w-4xl mx-auto overflow-hidden md:overflow-visible">
      {/* Decorative layout quotes */}
      <span className="absolute -top-12 -left-6 md:-left-12 font-serif text-[120px] md:text-[180px] text-gold-400/10 select-none leading-none pointer-events-none font-light">
        “
      </span>

      <div className="bg-[#1D1B19] border border-white/5 rounded-none p-8 md:p-12 shadow-2xl relative overflow-hidden backdrop-blur-sm min-h-[250px] flex flex-col justify-between">
        {/* Verification indicator */}
        <div className="flex items-center gap-1.5 text-[9px] text-white/55 font-mono tracking-[0.1em] uppercase mb-4">
          <MessageSquare className="h-3 w-3 text-gold-300 mr-1" />
          Couple review • Translated from French
        </div>

        {/* Highlighted Quote Content */}
        <div className="space-y-4">
          <p className="font-serif text-lg md:text-2xl text-white italic tracking-wide leading-relaxed font-light">
            "{active.quote}"
          </p>

          <div className="flex items-center gap-1">
            {[...Array(active.stars)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-gold-550 text-gold-550" />
            ))}
          </div>
        </div>

        {/* Author / Location tag */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-light">
          <div>
            <h4 className="font-sans font-medium text-white tracking-wide text-sm">
              {active.author}
            </h4>
            <p className="text-xs text-gold-300/60 font-mono mt-0.5">
              {active.location}
            </p>
          </div>

          {/* Dots Indicator & manual buttons */}
          <div className="flex items-center gap-4">
            {/* Dots */}
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  id={`dot-btn-${idx}`}
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 transition-all duration-300 ${
                    idx === currentIndex ? "w-6 bg-gold-400" : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>

            {/* Slider triggers */}
            <div className="flex gap-2">
              <button
                id="testimonial-prev-btn"
                onClick={handlePrev}
                className="p-2.5 rounded-none bg-charcoal-950/20 hover:bg-white/5 text-white/55 hover:text-white transition-colors border border-white/5 cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                id="testimonial-next-btn"
                onClick={handleNext}
                className="p-2.5 rounded-none bg-charcoal-950/20 hover:bg-white/5 text-white/55 hover:text-white transition-colors border border-white/5 cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <span className="absolute -bottom-16 -right-6 md:-right-12 font-serif text-[120px] md:text-[180px] text-gold-400/10 select-none leading-none pointer-events-none font-light">
        ”
      </span>
    </div>
  );
}
