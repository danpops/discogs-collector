import colors from './colors'
import { formatDelta, formatPrice } from './helpers'
export const fallbackTitle = 'Discogs Collection Snapshot'
export const buildSummaryItems = snapshot => [
  {
    label: 'Total Albums Owned',
    value: snapshot.summary?.totalRecordsOwned
  },
  {
    label: 'Average Record Price',
    value: `$${snapshot.summary?.averageRecordPrice} (${formatDelta(
      snapshot?.summary?.averageRecordPriceChange?.lastDay.delta
    )})`
  },
  {
    label: 'Median Record Price',
    value: `$${snapshot.summary?.medianRecordPrice} (${formatDelta(
      snapshot?.summary?.medianRecordPriceChange?.lastDay.delta
    )})`
  },
  {
    label: 'Estimated Floor Value',
    value: `$${snapshot.summary?.estimatedFloorValue} (${formatDelta(
      snapshot?.summary?.estimatedFloorValueChange?.lastDay.delta
    )})`
  }
]

export const buildCollectionInsightItems = snapshot => {
  const insights = snapshot.collectionInsights
  return [
    {
      label: 'Most Common Artist',
      value: insights?.mostCommonArtist
        ? `${insights.mostCommonArtist.artist} (${insights.mostCommonArtist.count})`
        : null
    },
    {
      label: 'Most Valuable Artist',
      value: insights?.mostValuableArtist
        ? `${insights.mostValuableArtist.artist} - $${insights.mostValuableArtist.value} (CAD)`
        : null
    },
    {
      label: 'Highest Average Price Artist',
      value: insights?.highestAveragePriceArtist
        ? `${insights.highestAveragePriceArtist.artist} - $${insights.highestAveragePriceArtist.average} (CAD)`
        : null
    },
    {
      label: 'Most Common Format',
      value: insights?.mostCommonFormat
        ? `${insights.mostCommonFormat.format} (${insights.mostCommonFormat.count})`
        : null
    }
  ]
}
export const buildTopChangeItems = topChanges =>
  (topChanges?.items || []).map((item, idx) => {
    const deltaColor =
      item.delta > 0 ? colors.positive : item.delta < 0 ? colors.negative : null

    return {
      id: item.releaseId,
      href: `/releases/${item.releaseId}`,
      label: `#${idx + 1} ${item.artist} - ${item.title}`,
      deltaText: formatDelta(item.delta),
      deltaStyle: deltaColor ? { color: deltaColor, fontWeight: 600 } : {}
    }
  })
export const buildTopValuableItems = topValuable =>
  (topValuable?.items || []).map(item => ({
    id: item.releaseId,
    href: `/releases/${item.releaseId}`,
    label: `#${item.rank} ${item.artist} - ${item.title}`,
    year: item.year,
    format: item.format?.name,
    value: formatPrice(item.value)
  }))
export const buildReleaseItems = releases =>
  (releases || []).map(release => ({
    id: release.releaseId,
    href: `/releases/${release.releaseId}`,
    label: `${release.artist} - ${release.title}`
  }))
export const buildReleasePagination = (releaseListMeta, releaseCount) => {
  const page = releaseListMeta?.page || 1
  const pageSize = releaseListMeta?.pageSize || 1
  const total = releaseListMeta?.total || 0
  const hasMore = total > (releaseCount || 0)
  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  return {
    page,
    hasMore,
    metaText: `Showing page ${page} of ${totalPages}`
  }
}
