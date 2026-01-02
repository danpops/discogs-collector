import ReleaseImages from '../ReleaseImages'
import TracklistTable from '../TracklistTable'
import GridPanel from '../GridPanel'
import DefinitionGrid from '../DefinitionGrid'
import GridList from '../GridList'
import colors from '../../lib/colors'
import {
  Subheading,
  Table,
  TableCell,
  TableHeadCell,
  TableHeaderRow,
  TableRow,
  TableWrapper
} from '../ui'
import {
  AlbumArt,
  AlbumGrid,
  AlbumHeading,
  AlbumTitle,
  RawPayload
} from './styles'
import { formatDelta } from '../../lib/helpers'

function ReleaseDetail ({ detail }) {
  if (!detail) return null

  const discogs = detail.discogs || {}
  const firstImage = discogs.images?.[0]
  const formatDescription = detail.format
    ? `${detail.format.name} x${detail.format.qty} [${(
        detail.format.descriptions || []
      ).join(', ')}]`
    : '—'
  const detailItems = [
    { label: 'Country', value: detail.country },
    { label: 'Format', value: formatDescription },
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

  return (
    <GridPanel>
      <AlbumGrid>
        <AlbumHeading>
          {firstImage && <AlbumArt src={firstImage.uri} alt={detail.title} />}
          <AlbumTitle>
            <h3>{detail.title}</h3>
            <h4>{detail.artist}</h4>
            <h5>{detail.year}</h5>
          </AlbumTitle>
        </AlbumHeading>
        <DefinitionGrid items={detailItems} />
        <StatsHistoryTable statsHistory={detail.statsHistory} />
        <TracklistTable title={null} tracklist={discogs?.tracklist || []} />
        {discogs.notes && <RawPayload>{discogs.notes}</RawPayload>}
        <div>
          <GridList
            key='formats'
            items={discogs?.formats || []}
            getKey={(fmt, idx) => `${fmt.name || 'fmt'}-${idx}`}
            renderItem={format => <FormatItem format={format} />}
          />
          <GridList
            key='labels'
            items={discogs?.labels || []}
            getKey={(label, idx) => `${label.id || idx}`}
            renderItem={label => <LabelItem label={label} />}
          />
          <GridList
            key='identifiers'
            items={discogs?.identifiers || []}
            getKey={(identifier, idx) => `${identifier.type || 'id'}-${idx}`}
            renderItem={identifier => (
              <IdentifierItem identifier={identifier} />
            )}
          />
        </div>
        <ReleaseImages title={null} images={discogs.images || []} />
        {/* <RawPayload>{JSON.stringify(discogs, null, 2)}</RawPayload> */}
      </AlbumGrid>
    </GridPanel>
  )
}

function StatsHistoryTable ({ statsHistory = [] }) {
  if (!statsHistory.length) return null

  const formatNumber = value =>
    value === null || value === undefined ? '—' : Number(value).toLocaleString()

  const formatPrice = value =>
    value === null || value === undefined
      ? '—'
      : `$${Number(value).toLocaleString()}`

  return (
    <div>
      <Subheading>Daily stats history</Subheading>
      <TableWrapper>
        <Table>
          <thead>
            <TableHeaderRow>
              <TableHeadCell>Date</TableHeadCell>
              <TableHeadCell>Have</TableHeadCell>
              <TableHeadCell>Want</TableHeadCell>
              <TableHeadCell>Lowest listing</TableHeadCell>
              <TableHeadCell>For sale</TableHeadCell>
              <TableHeadCell>Δ vs prior day</TableHeadCell>
            </TableHeaderRow>
          </thead>
          <tbody>
            {statsHistory.map((entry, idx) => {
              const previous = idx > 0 ? statsHistory[idx - 1] : null
              const hasCurrentLowest =
                entry.lowestListing !== null &&
                entry.lowestListing !== undefined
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

              return (
                <TableRow key={entry.day}>
                  <TableCell>{entry.day}</TableCell>
                  <TableCell>{formatNumber(entry.haveCount)}</TableCell>
                  <TableCell>{formatNumber(entry.wantCount)}</TableCell>
                  <TableCell>{formatPrice(entry.lowestListing)}</TableCell>
                  <TableCell>{formatNumber(entry.numForSale)}</TableCell>
                  <TableCell
                    style={
                      deltaColor ? { color: deltaColor, fontWeight: 600 } : {}
                    }
                  >
                    {formatDelta(delta)}
                  </TableCell>
                </TableRow>
              )
            })}
          </tbody>
        </Table>
      </TableWrapper>
    </div>
  )
}

function FormatItem ({ format }) {
  return (
    <span>
      {format.name} x{format.qty} [{(format.descriptions || []).join(', ')}]
    </span>
  )
}
function LabelItem ({ label }) {
  return (
    <>
      {label.name} {label.catno ? `(${label.catno})` : ''}{' '}
      {label.resource_url ? (
        <a href={label.resource_url} target='_blank' rel='noreferrer'>
          Link
        </a>
      ) : null}
    </>
  )
}
function IdentifierItem ({ identifier }) {
  return (
    <span>
      {identifier.type}{' '}
      {identifier.description ? `(${identifier.description})` : ''}:{' '}
      {identifier.value}
    </span>
  )
}

export default ReleaseDetail
