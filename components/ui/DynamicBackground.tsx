"use client";

import React from "react";
import { motion } from "framer-motion";

export const DynamicBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#050505]">
      {/* Noise Texture */}
      <div 
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />
      
      {/* Massive Blurry Orbs with continuous slow rotation */}
      <motion.div 
        animate={{ rotate: 360, y: [0, -50, 0] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-tr from-transparent via-[#222] to-[#111] blur-[100px] opacity-60 mix-blend-screen origin-center"
      />
      
      <motion.div 
        animate={{ rotate: -360, y: [0, 50, 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] rounded-full bg-gradient-to-tl from-[#1a1a1a] via-[#0a0a0a] to-transparent blur-[120px] opacity-80 origin-center"
      />
    </div>
  );
};
