export const formatDelta = delta => {
  if (delta === null || delta === undefined) return '—'
  if (delta === 0) return '$0'

  const sign = delta > 0 ? '+' : '-'
  return `${sign}$${Math.abs(delta).toLocaleString()}`
}
