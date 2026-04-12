import type { CSSProperties } from 'react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'

const toasterStyle = {
  '--normal-bg': 'var(--card)',
  '--normal-text': 'var(--foreground)',
  '--normal-border': 'var(--border)',
  '--success-bg': 'var(--sonner-success-bg)',
  '--success-border': 'var(--sonner-success-border)',
  '--success-text': 'var(--sonner-success-text)',
  '--info-bg': 'var(--sonner-info-bg)',
  '--info-border': 'var(--sonner-info-border)',
  '--info-text': 'var(--sonner-info-text)',
  '--warning-bg': 'var(--sonner-warning-bg)',
  '--warning-border': 'var(--sonner-warning-border)',
  '--warning-text': 'var(--sonner-warning-text)',
  '--error-bg': 'var(--sonner-error-bg)',
  '--error-border': 'var(--sonner-error-border)',
  '--error-text': 'var(--sonner-error-text)',
} as CSSProperties

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme='light'
      richColors
      position='bottom-right'
      className='toaster group [&_div[data-content]]:w-full'
      style={toasterStyle}
      {...props}
    />
  )
}
