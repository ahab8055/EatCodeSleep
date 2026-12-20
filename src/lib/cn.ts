import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Our --text-* size tokens (global.css @theme); without this twMerge reads text-ui as a colour and drops it.
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ['micro', 'ui', 'body-md', 'lead'] } },
});

/**
 * Merge Tailwind classes with conflict resolution.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
