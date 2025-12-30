import ReleaseImages from '../ReleaseImages'
import TracklistTable from '../TracklistTable'
import GridPanel from '../GridPanel'
import DefinitionGrid from '../DefinitionGrid'
import GridList from '../GridList'
import { InlineGrid, Stack, Subheading } from '../ui'
import { AlbumArt, InfoGrid, RawPayload } from './styles'

function ReleaseDetail ({ detail }) {
  if (!detail) return null

  const discogs = detail.discogs || {}
  const firstImage = discogs.images?.[0]
  const formatDescription = detail.format
    ? `${detail.format.name} x${detail.format.qty} [${(
        detail.format.descriptions || []
      ).join(', ')}]`
    : '—'
  const hasImages = (discogs.images || []).length > 0
  const hasTracklist = (discogs.tracklist || []).length > 0
  const statItems = [
    { label: 'Have', value: detail.stats?.haveCount },
    { label: 'Want', value: detail.stats?.wantCount },
    {
      label: 'Lowest Listing',
      value: `$${detail.stats?.lowestListing} (CAD)`
    },
    { label: 'For Sale', value: detail.stats?.numForSale }
  ]
  const discogsStatItems = [
    {
      label: 'Release URL',
      value: discogs.uri ? (
        <a href={discogs.uri} target='_blank' rel='noreferrer'>
          Open
        </a>
      ) : null
    },
    {
      label: 'Genres',
      value: (discogs.genres || []).join(', ') || '—'
    },
    {
      label: 'Styles',
      value: (discogs.styles || []).join(', ') || '—'
    },
    {
      label: 'Released',
      value: discogs.released_formatted || discogs.released
    },
    { label: 'Format Quantity', value: discogs.format_quantity },
    {
      label: 'Lowest Price',
      value: `$${discogs.lowest_price} (USD)`
    },
    { label: 'Number For Sale', value: discogs.num_for_sale },
    { label: 'Estimated Weight', value: discogs.estimated_weight }
  ]

  return (
    <GridPanel>
      <Stack $gap='1rem'>
        <InfoGrid>
          {firstImage ? (
            <AlbumArt src={firstImage.uri} alt={detail.title} />
          ) : null}
          <DefinitionGrid
            items={[
              { label: 'Artist', value: detail.artist },
              { label: 'Title', value: detail.title },
              { label: 'Country', value: detail.country },
              { label: 'Format', value: formatDescription },
              {
                label: 'Labels',
                value: (detail.labels || []).join(', ') || '—'
              }
            ]}
          />
        </InfoGrid>
        <DefinitionGrid items={statItems} />
        <DefinitionGrid items={discogsStatItems} />
        {hasTracklist && (
          <TracklistTable title={null} tracklist={discogs.tracklist || []} />
        )}
        {discogs.notes && <RawPayload>{discogs.notes}</RawPayload>}
        <InlineGrid $gap='0.75rem'>
          {discogs.formats?.length && (
            <GridList
              items={discogs.formats}
              getKey={(fmt, idx) => `${fmt.name || 'fmt'}-${idx}`}
              renderItem={fmt => (
                <span>
                  {fmt.name} x{fmt.qty} [{(fmt.descriptions || []).join(', ')}]
                </span>
              )}
            />
          )}
          {discogs.labels?.length && (
            <InlineGrid>
              <GridList
                items={discogs.labels}
                getKey={(label, idx) => `${label.id || idx}`}
                renderItem={label => (
                  <>
                    {label.name} {label.catno ? `(${label.catno})` : ''}{' '}
                    {label.resource_url ? (
                      <a
                        href={label.resource_url}
                        target='_blank'
                        rel='noreferrer'
                      >
                        Link
                      </a>
                    ) : null}
                  </>
                )}
              />
            </InlineGrid>
          )}
          {discogs.identifiers?.length && (
            <InlineGrid>
              <GridList
                items={discogs.identifiers}
                getKey={(identifier, idx) =>
                  `${identifier.type || 'id'}-${idx}`
                }
                renderItem={identifier => (
                  <span>
                    {identifier.type}{' '}
                    {identifier.description
                      ? `(${identifier.description})`
                      : ''}
                    : {identifier.value}
                  </span>
                )}
              />
            </InlineGrid>
          )}
        </InlineGrid>
        {discogs.community && (
          <DefinitionGrid
            items={[
              { label: 'Have', value: discogs.community.have },
              { label: 'Want', value: discogs.community.want },
              { label: 'Rating Count', value: discogs.community.rating?.count },
              {
                label: 'Rating Average',
                value: discogs.community.rating?.average
              }
            ]}
          />
        )}
        <InlineGrid>
          {hasImages && (
            <ReleaseImages title={null} images={discogs.images || []} />
          )}
        </InlineGrid>
        {/* <RawPayload>{JSON.stringify(discogs, null, 2)}</RawPayload> */}
      </Stack>
    </GridPanel>
  )
}

export default ReleaseDetail
