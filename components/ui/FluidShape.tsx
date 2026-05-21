import React from "react";
import { cn } from "@/lib/utils";

interface FluidShapeProps {
  className?: string;
}

export const FluidShape = ({ className }: FluidShapeProps) => (
  <svg
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("absolute blur-3xl opacity-50 mix-blend-screen", className)}
  >
    <path
      fill="currentColor"
      d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18,97.7,-2C98.6,14,94.4,30.5,84.6,43.2C74.8,55.9,59.4,64.8,43.6,71.7C27.8,78.6,11.6,83.5,-4.4,85.2C-20.4,86.9,-36.4,83.7,-51.1,75.9C-65.8,68.1,-79.2,55.7,-88.1,40.6C-97,25.5,-101.4,7.7,-98.6,-8.8C-95.8,-25.3,-85.8,-40.3,-72.5,-51C-59.2,-61.7,-42.6,-68.1,-27.6,-73.2C-12.6,-78.3,-2.3,-82.1,12.5,-80.7C27.3,-79.3,42.1,-72.7,44.7,-76.4Z"
      transform="translate(100 100) scale(1.1)"
    />
  </svg>
);
