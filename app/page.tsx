"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { deckSlides } from "@/config/deck-content";

export default function ExecutivePitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, deckSlides.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  if (!isReady) return null;

  const slide = deckSlides[currentSlide];

  return (
    <div className="fixed inset-0 w-full h-full bg-[#000000] text-white font-sans overflow-hidden selection:bg-neutral-800 selection:text-white">
      
      {/* Subtle Executive Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-transparent via-[#111111] to-[#0a0a0a] blur-[100px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tl from-[#1a1a1a] via-[#050505] to-transparent blur-[120px]" />
      </div>

      {/* NAV */}
      <nav className="absolute top-0 left-0 w-full px-8 py-8 flex justify-between items-center z-50 pointer-events-none">
        <div className="font-semibold text-sm tracking-wide text-neutral-400">Builder's Club, BITS Pilani</div>
        <div className="text-xs font-mono text-neutral-600 uppercase tracking-widest"></div>
      </nav>

      {/* SLIDE PROGRESSION */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 flex gap-3 pointer-events-none">
        {deckSlides.map((_, i) => (
          <div 
            key={i} 
            className={`h-[2px] transition-all duration-700 rounded-full ${
              currentSlide === i ? "w-8 bg-white" : "w-2 bg-neutral-800"
            }`}
          />
        ))}
      </div>

      {/* MAIN SLIDE RENDERER */}
      <main className="w-full h-full relative z-10 flex items-center justify-center px-12 lg:px-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full flex items-center justify-center"
          >
            {slide.content}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}