const skipLinkClassName =
  'fixed left-4 top-4 z-[100] -translate-y-[200%] rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground shadow-md outline-none transition-transform focus-visible:translate-y-0 focus-visible:ring-2 focus-visible:ring-ring'

export function SkipLink() {
  return (
    <a href='#main-content' className={skipLinkClassName}>
      İçeriğe geç
    </a>
  )
}
