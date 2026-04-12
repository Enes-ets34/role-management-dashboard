import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function mergeAriaDescribedBy(
  parts: Array<string | null | undefined>
): string | undefined {
  const s = parts.filter(Boolean).join(' ').trim()
  return s || undefined
}

export function unwrapErrorMessage(
  error: unknown,
  fallback = 'Bir hata oluştu'
): string {
  if (typeof error === 'string') return error
  if (error instanceof Error) return error.message
  return fallback
}
