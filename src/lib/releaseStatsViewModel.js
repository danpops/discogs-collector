import colors from './colors'
import { formatDelta, formatNumber, formatPrice } from './helpers'

export const buildStatsHistoryRows = statsHistory =>
  (statsHistory || []).map((entry, idx, list) => {
    const previous = idx > 0 ? list[idx - 1] : null
    const hasCurrentLowest =
      entry.lowestListing !== null && entry.lowestListing !== undefined
    const hasPrevLowest =
      previous &&
      previous.lowestListing !== null &&
      previous.lowestListing !== undefined
    const delta =
      hasCurrentLowest && hasPrevLowest
        ? entry.lowestListing - previous.lowestListing
        : null
    const deltaColor =
      delta > 0 ? colors.positive : delta < 0 ? colors.negative : null

    return {
      id: entry.day,
      day: entry.day,
      have: formatNumber(entry.haveCount),
      want: formatNumber(entry.wantCount),
      lowestListing: formatPrice(entry.lowestListing),
      numForSale: formatNumber(entry.numForSale),
      deltaText: formatDelta(delta),
      deltaStyle: deltaColor ? { color: deltaColor, fontWeight: 600 } : {}
    }
  })
