import { clsx, type ClassValue } from "clsx";

/**
 * `cn()` — class-name composer used across UI components.
 * Wraps `clsx` so swapping to `tailwind-merge` later is one edit.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** Pad a number with leading zeros (e.g. 7 → "07"). */
export function pad(n: number, width = 2): string {
  return String(n).padStart(width, "0");
}
