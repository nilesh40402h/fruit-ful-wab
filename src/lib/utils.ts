import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Fruit } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number, unit?: Fruit['unit']) {
  const priceString = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(price);

  if (unit && unit !== 'piece') {
    return `${priceString} / ${unit}`;
  }
  return priceString;
}
