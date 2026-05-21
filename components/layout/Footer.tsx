import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface FooterProps {
  currentSlide: number;
  slidesCount: number;
  onPrev: () => void;
  onNext: () => void;
}

export const Footer = ({ currentSlide, slidesCount, onPrev, onNext }: FooterProps) => {
  return (
    <footer className="fixed bottom-0 left-0 w-full px-6 py-6 md:px-10 md:pb-8 z-50 flex justify-end">
      <div className="flex gap-2 p-1.5 rounded-full border shadow-sm backdrop-blur-md bg-white/70 border-neutral-200">
        <button 
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="w-10 h-10 flex items-center justify-center rounded-full transition-colors disabled:opacity-30 hover:bg-neutral-100 text-neutral-600"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button 
          onClick={onNext}
          disabled={currentSlide === slidesCount - 1}
          className="w-10 h-10 flex items-center justify-center rounded-full transition-all disabled:opacity-30 bg-black text-white hover:bg-neutral-800 shadow-sm"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
