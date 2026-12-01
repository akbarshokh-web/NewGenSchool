import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Tailwind CSS klasslarini xavfsiz birlashtirish yordamchisi (shadcn/ui uslubida)
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
