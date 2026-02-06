import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getStarFill = (rating: number) => {
  const rounded = Math.round(rating * 2) / 2; // nearest 0.5

  return Array.from({ length: 5 }, (_, i) => {
    if (rounded >= i + 1) return "full";
    if (rounded >= i + 0.5) return "half";
    return "empty";
  });
};
