import { buildStatsHistoryRows } from './releaseStatsViewModel'

const formatDescription = format => {
  if (!format) return '—'
  const descriptions = (format.descriptions || []).join(', ')
  return `${format.name} x${format.qty} [${descriptions}]`
}

const buildDetailItems = detail => {
  const discogs = detail.discogs || {}
  return [
    { label: 'Country', value: detail.country },
    { label: 'Format', value: formatDescription(detail.format) },
    {
      label: 'Released',
      value: discogs.released_formatted || discogs.released
    },
    {
      label: 'Labels',
      value: (detail.labels || []).join(', ') || '—'
    },
    { label: 'Have', value: detail.stats?.haveCount },
    { label: 'Want', value: detail.stats?.wantCount },
    {
      label: 'Lowest Listing',
      value: `$${detail.stats?.lowestListing} (CAD)`
    },
    { label: 'Number For Sale', value: detail.stats?.numForSale },
    {
      label: 'Genres',
      value: (discogs.genres || []).join(', ') || '—'
    },
    {
      label: 'Styles',
      value: (discogs.styles || []).join(', ') || '—'
    },
    { label: 'Rating Count', value: discogs?.community?.rating?.count },
    {
      label: 'Rating Average',
      value: discogs.community?.rating?.average
    }
  ]
}

const buildFormats = formats =>
  (formats || []).map((format, idx) => ({
    id: `${format.name || 'fmt'}-${idx}`,
    text: `${format.name} x${format.qty} [${(format.descriptions || []).join(
      ', '
    )}]`
  }))

const buildLabels = labels =>
  (labels || []).map((label, idx) => ({
    id: `${label.id || idx}`,
    text: `${label.name}${label.catno ? ` (${label.catno})` : ''}`,
    href: label.resource_url
  }))

const buildIdentifiers = identifiers =>
  (identifiers || []).map((identifier, idx) => ({
    id: `${identifier.type || 'id'}-${idx}`,
    text: `${identifier.type}${
      identifier.description ? ` (${identifier.description})` : ''
    }: ${identifier.value}`
  }))

export const buildReleaseDetailView = detail => {
  if (!detail) return null
  const discogs = detail.discogs

  return {
    heading: {
      imageSrc: discogs?.images?.[0]?.uri,
      title: detail.title,
      artist: detail.artist,
      year: detail.year
    },
    detailItems: buildDetailItems(detail),
    statsHistory: buildStatsHistoryRows(detail.statsHistory),
    tracklist: discogs?.tracklist || [],
    notes: discogs?.notes,
    formats: buildFormats(discogs?.formats),
    labels: buildLabels(discogs?.labels),
    identifiers: buildIdentifiers(discogs?.identifiers),
    images: discogs?.images || []
  }
}
