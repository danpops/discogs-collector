export const formatDelta = delta => {
  if (delta === null || delta === undefined) return '—'
  if (delta === 0) return '$0'

  const sign = delta > 0 ? '+' : '-'
  return `${sign}$${Math.abs(delta).toFixed(2).toLocaleString()}`
}

export const formatNumber = value => {
  if (value === null || value === undefined) return '—'
  return Number(value).toLocaleString()
}

export const formatPrice = value => {
  if (value === null || value === undefined) return '—'
  return `$${Number(value).toFixed(2).toLocaleString()}`
}
