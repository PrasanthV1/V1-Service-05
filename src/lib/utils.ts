import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind class names safely, resolving conflicts
 * (e.g. "p-2 p-4" -> "p-4"). Standard shadcn/ui convention,
 * used throughout components/ui and every feature module.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
