import React from "react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  slidesCount: number;
  currentSlide: number;
  onSlideChange: (index: number) => void;
}

export const Header = ({ slidesCount, currentSlide, onSlideChange }: HeaderProps) => {
  return (
    <header className="px-6 py-5 md:px-10 md:py-6 flex justify-between items-center z-50 fixed w-full top-0 bg-white/80 backdrop-blur-md border-b border-neutral-200/60">
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 flex items-center justify-center font-bold text-sm bg-black text-white rounded-md shadow-sm">
          B
        </div>
        <span className="font-sans font-medium tracking-tight text-neutral-800 text-sm">
          Builder's Club, BITS Pilani
        </span>
      </div>

      <div className="flex gap-1.5">
        {Array.from({ length: slidesCount }).map((_, i) => (
          <button 
            key={i} 
            onClick={() => onSlideChange(i)}
            className="p-1 cursor-pointer focus:outline-none group relative"
          >
            <div 
              className={cn(
                "h-1.5 transition-all duration-300 rounded-full",
                currentSlide === i 
                  ? "w-8 bg-neutral-800" 
                  : "w-2 bg-neutral-300 hover:bg-neutral-400"
              )} 
            />
          </button>
        ))}
      </div>
    </header>
  );
};
