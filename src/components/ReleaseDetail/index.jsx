import ReleaseImages from '../ReleaseImages'
import TracklistTable from '../TracklistTable'
import GridPanel from '../GridPanel'
import DefinitionGrid from '../DefinitionGrid'
import GridList from '../GridList'
import {
  Container,
  AlbumArt,
  RawPayload,
  InfoGrid,
  InlineGrid,
  Subheading
} from './styles'

function ReleaseDetail ({ detail }) {
  if (!detail) return null

  const discogs = detail.discogs || {}
  const firstImage = discogs.images?.[0]
  const formatDescription = detail.format
    ? `${detail.format.name} x${detail.format.qty} [${(
        detail.format.descriptions || []
      ).join(', ')}]`
    : '—'
  const releaseMeta = detail.year ? `Year: ${detail.year}` : null
  const hasImages = (discogs.images || []).length > 0
  const hasTracklist = (discogs.tracklist || []).length > 0

  return (
    <Container>
      <GridPanel title='Release' meta={releaseMeta}>
        <InfoGrid>
          {firstImage
            ? <AlbumArt src={firstImage.uri} alt={detail.title} />
            : null}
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
      </GridPanel>

      <GridPanel title='Stats'>
        <DefinitionGrid
          items={[
            { label: 'Have', value: detail.stats?.haveCount },
            { label: 'Want', value: detail.stats?.wantCount },
            { label: 'Lowest Listing', value: detail.stats?.lowestListing },
            { label: 'For Sale', value: detail.stats?.numForSale }
          ]}
        />
      </GridPanel>

      <GridPanel title='Discogs Metadata'>
        <InlineGrid>
          <DefinitionGrid
            items={[
              {
                label: 'Release URL',
                value: discogs.uri
                  ? (
                    <a href={discogs.uri} target='_blank' rel='noreferrer'>
                      Open
                    </a>
                    )
                  : null
              },
              {
                label: 'Resource URL',
                value: discogs.resource_url
                  ? (
                    <a
                      href={discogs.resource_url}
                      target='_blank'
                      rel='noreferrer'
                    >
                      Open
                    </a>
                    )
                  : null
              },
              {
                label: 'Genres',
                value: (discogs.genres || []).join(', ') || '—'
              },
              {
                label: 'Styles',
                value: (discogs.styles || []).join(', ') || '—'
              },
              { label: 'Images', value: (discogs.images || []).length },
              { label: 'Status', value: discogs.status },
              { label: 'Data Quality', value: discogs.data_quality },
              {
                label: 'Released',
                value: discogs.released_formatted || discogs.released
              },
              { label: 'Format Quantity', value: discogs.format_quantity },
              { label: 'Lowest Price', value: discogs.lowest_price },
              { label: 'Number For Sale', value: discogs.num_for_sale },
              { label: 'Estimated Weight', value: discogs.estimated_weight },
              {
                label: 'Blocked From Sale',
                value:
                  discogs.blocked_from_sale === undefined
                    ? '—'
                    : String(discogs.blocked_from_sale)
              },
              {
                label: 'Is Offensive',
                value:
                  discogs.is_offensive === undefined
                    ? '—'
                    : String(discogs.is_offensive)
              }
            ]}
          />

          {discogs.formats?.length
            ? (
              <InlineGrid>
                <Subheading>Formats</Subheading>
                <GridList
                  items={discogs.formats}
                  getKey={(fmt, idx) => `${fmt.name || 'fmt'}-${idx}`}
                  renderItem={fmt => (
                    <span>
                      {fmt.name} x{fmt.qty} [{(fmt.descriptions || []).join(', ')}
                      ]
                    </span>
                  )}
                />
              </InlineGrid>
              )
            : null}

          {discogs.labels?.length
            ? (
              <InlineGrid>
                <Subheading>Labels (Discogs)</Subheading>
                <GridList
                  items={discogs.labels}
                  getKey={(label, idx) => `${label.id || idx}`}
                  renderItem={label => (
                    <>
                      {label.name} {label.catno ? `(${label.catno})` : ''}{' '}
                      {label.resource_url
                        ? (
                          <a
                            href={label.resource_url}
                            target='_blank'
                            rel='noreferrer'
                          >
                            Link
                          </a>
                          )
                        : null}
                    </>
                  )}
                />
              </InlineGrid>
              )
            : null}

          {discogs.companies?.length
            ? (
              <InlineGrid>
                <Subheading>Companies</Subheading>
                <GridList
                  items={discogs.companies}
                  getKey={(company, idx) => `${company.id || idx}`}
                  renderItem={company => (
                    <>
                      {company.entity_type_name || company.entity_type}:{' '}
                      {company.name} {company.catno ? `(${company.catno})` : ''}{' '}
                      {company.resource_url
                        ? (
                          <a
                            href={company.resource_url}
                            target='_blank'
                            rel='noreferrer'
                          >
                            Link
                          </a>
                          )
                        : null}
                    </>
                  )}
                />
              </InlineGrid>
              )
            : null}

          {discogs.identifiers?.length
            ? (
              <InlineGrid>
                <Subheading>Identifiers</Subheading>
                <GridList
                  items={discogs.identifiers}
                  getKey={(identifier, idx) =>
                  `${identifier.type || 'id'}-${idx}`}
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
              )
            : null}

          {discogs.extraartists?.length
            ? (
              <InlineGrid>
                <Subheading>Extra Artists</Subheading>
                <GridList
                  items={discogs.extraartists}
                  getKey={(artist, idx) => `${artist.id || idx}`}
                  renderItem={artist => (
                    <>
                      {artist.name} {artist.role ? `- ${artist.role}` : ''}{' '}
                      {artist.resource_url
                        ? (
                          <a
                            href={artist.resource_url}
                            target='_blank'
                            rel='noreferrer'
                          >
                            Link
                          </a>
                          )
                        : null}
                    </>
                  )}
                />
              </InlineGrid>
              )
            : null}
        </InlineGrid>
      </GridPanel>

      {discogs.community
        ? (
          <GridPanel title='Community'>
            <DefinitionGrid
              items={[
                { label: 'Have', value: discogs.community.have },
                { label: 'Want', value: discogs.community.want },
                { label: 'Rating Count', value: discogs.community.rating?.count },
                {
                  label: 'Rating Average',
                  value: discogs.community.rating?.average
                },
                {
                  label: 'Submitter',
                  value: discogs.community.submitter?.username
                },
                {
                  label: 'Contributors',
                  value: (discogs.community.contributors || [])
                    .map(c => c.username)
                    .join(', ')
                },
                { label: 'Status', value: discogs.community.status },
                { label: 'Data Quality', value: discogs.community.data_quality }
              ]}
            />
          </GridPanel>
          )
        : null}

      {discogs.notes
        ? (
          <GridPanel title='Notes'>
            <RawPayload>{discogs.notes}</RawPayload>
          </GridPanel>
          )
        : null}

      {hasImages
        ? (
          <GridPanel title='Images'>
            <ReleaseImages title={null} images={discogs.images || []} />
          </GridPanel>
          )
        : null}

      {hasTracklist
        ? (
          <GridPanel title='Tracklist'>
            <TracklistTable title={null} tracklist={discogs.tracklist || []} />
          </GridPanel>
          )
        : null}

      {discogs.videos?.length
        ? (
          <GridPanel title='Videos'>
            <GridList
              items={discogs.videos}
              getKey={(video, index) => `${video.uri || index}`}
              renderItem={video => (
                <InlineGrid>
                  <Subheading>{video.title}</Subheading>
                  <span>
                    URI:{' '}
                    {video.uri
                      ? (
                        <a href={video.uri} target='_blank' rel='noreferrer'>
                          Watch
                        </a>
                        )
                      : (
                          '—'
                        )}
                  </span>
                  <span>Description: {video.description}</span>
                  <span>Duration: {video.duration}</span>
                </InlineGrid>
              )}
            />
          </GridPanel>
          )
        : null}

      <GridPanel title='Raw Discogs Payload'>
        <RawPayload>{JSON.stringify(discogs, null, 2)}</RawPayload>
      </GridPanel>
    </Container>
  )
}

export default ReleaseDetail
