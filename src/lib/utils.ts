import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** `aria-describedby` için id listesini tek stringde birleştirir. */
export function mergeAriaDescribedBy(
  parts: Array<string | null | undefined>
): string | undefined {
  const s = parts.filter(Boolean).join(' ').trim()
  return s || undefined
}
