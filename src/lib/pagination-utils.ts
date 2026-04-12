export function getPageNumbers(
  currentPage: number,
  totalPages: number
): Array<number | 'ellipsis'> {
  if (totalPages < 1) return []
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const add = (s: Set<number>, p: number) => {
    if (p >= 1 && p <= totalPages) s.add(p)
  }
  const pages = new Set<number>()
  add(pages, 1)
  add(pages, totalPages)
  for (let p = currentPage - 1; p <= currentPage + 1; p++) add(pages, p)

  const sorted = [...pages].sort((a, b) => a - b)
  const out: Array<number | 'ellipsis'> = []
  let prev = 0
  for (const p of sorted) {
    if (prev > 0 && p - prev > 1) out.push('ellipsis')
    out.push(p)
    prev = p
  }
  return out
}
