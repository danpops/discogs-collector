import ReleaseImages from '../ReleaseImages'
import TracklistTable from '../TracklistTable'
import {
  Container,
  Section,
  SectionTitle,
  FlexList,
  StatList,
  AlbumArt,
  RawPayload
} from './styles'

function ReleaseDetail ({ detail }) {
  if (!detail) return null

  const firstImage = detail.discogs?.images?.[0]

  return (
    <Container>
      <Section>
        <SectionTitle>Release</SectionTitle>
        <p>Artist: {detail.artist}</p>
        <p>Title: {detail.title}</p>
        <p>Year: {detail.year}</p>
        <p>Country: {detail.country}</p>
        <p>
          Format: {detail.format?.name} x{detail.format?.qty} [{(detail.format?.descriptions || []).join(', ')}]
        </p>
        <p>Labels: {(detail.labels || []).join(', ')}</p>
        {firstImage && <AlbumArt src={firstImage.uri} alt={detail.title} />}
      </Section>

      <Section>
        <SectionTitle>Stats</SectionTitle>
        <StatList>
          <li>Have: {detail.stats?.haveCount}</li>
          <li>Want: {detail.stats?.wantCount}</li>
          <li>Lowest Listing: {detail.stats?.lowestListing}</li>
          <li>For Sale: {detail.stats?.numForSale}</li>
        </StatList>
      </Section>

      <Section>
        <SectionTitle>Discogs Metadata</SectionTitle>
        <FlexList>
          <li>
            Release URL:{' '}
            {detail.discogs?.uri ? (
              <a href={detail.discogs.uri} target='_blank' rel='noreferrer'>Open</a>
            ) : (
              '—'
            )}
          </li>
          <li>
            Resource URL:{' '}
            {detail.discogs?.resource_url ? (
              <a href={detail.discogs.resource_url} target='_blank' rel='noreferrer'>Open</a>
            ) : (
              '—'
            )}
          </li>
          <li>Genres: {(detail.discogs?.genres || []).join(', ')}</li>
          <li>Styles: {(detail.discogs?.styles || []).join(', ')}</li>
          <li>Images: {(detail.discogs?.images || []).length}</li>
          <li>Status: {detail.discogs?.status}</li>
          <li>Data Quality: {detail.discogs?.data_quality}</li>
          <li>Released: {detail.discogs?.released_formatted || detail.discogs?.released}</li>
          <li>Format Quantity: {detail.discogs?.format_quantity}</li>
          <li>Lowest Price: {detail.discogs?.lowest_price}</li>
          <li>Number For Sale: {detail.discogs?.num_for_sale}</li>
          <li>Estimated Weight: {detail.discogs?.estimated_weight}</li>
          <li>Blocked From Sale: {String(detail.discogs?.blocked_from_sale)}</li>
          <li>Is Offensive: {String(detail.discogs?.is_offensive)}</li>
        </FlexList>

        {detail.discogs?.formats?.length ? (
          <Section>
            <SectionTitle>Formats</SectionTitle>
            <FlexList>
              {detail.discogs.formats.map((fmt, idx) => (
                <li key={`${fmt.name || 'fmt'}-${idx}`}>
                  {fmt.name} x{fmt.qty} [{(fmt.descriptions || []).join(', ')}]
                </li>
              ))}
            </FlexList>
          </Section>
        ) : null}

        {detail.discogs?.labels?.length ? (
          <Section>
            <SectionTitle>Labels (Discogs)</SectionTitle>
            <FlexList>
              {detail.discogs.labels.map((label, idx) => (
                <li key={`${label.id || idx}`}>
                  {label.name} {label.catno ? `(${label.catno})` : ''}{' '}
                  {label.resource_url ? (
                    <a href={label.resource_url} target='_blank' rel='noreferrer'>Link</a>
                  ) : null}
                </li>
              ))}
            </FlexList>
          </Section>
        ) : null}

        {detail.discogs?.companies?.length ? (
          <Section>
            <SectionTitle>Companies</SectionTitle>
            <FlexList>
              {detail.discogs.companies.map((company, idx) => (
                <li key={`${company.id || idx}`}>
                  {company.entity_type_name || company.entity_type}: {company.name} {company.catno ? `(${company.catno})` : ''}{' '}
                  {company.resource_url ? (
                    <a href={company.resource_url} target='_blank' rel='noreferrer'>Link</a>
                  ) : null}
                </li>
              ))}
            </FlexList>
          </Section>
        ) : null}

        {detail.discogs?.identifiers?.length ? (
          <Section>
            <SectionTitle>Identifiers</SectionTitle>
            <FlexList>
              {detail.discogs.identifiers.map((identifier, idx) => (
                <li key={`${identifier.type || 'id'}-${idx}`}>
                  {identifier.type} {identifier.description ? `(${identifier.description})` : ''}: {identifier.value}
                </li>
              ))}
            </FlexList>
          </Section>
        ) : null}

        {detail.discogs?.extraartists?.length ? (
          <Section>
            <SectionTitle>Extra Artists</SectionTitle>
            <FlexList>
              {detail.discogs.extraartists.map((artist, idx) => (
                <li key={`${artist.id || idx}`}>
                  {artist.name} {artist.role ? `- ${artist.role}` : ''}{' '}
                  {artist.resource_url ? (
                    <a href={artist.resource_url} target='_blank' rel='noreferrer'>Link</a>
                  ) : null}
                </li>
              ))}
            </FlexList>
          </Section>
        ) : null}

        {detail.discogs?.community ? (
          <Section>
            <SectionTitle>Community</SectionTitle>
            <FlexList>
              <li>Have: {detail.discogs.community.have}</li>
              <li>Want: {detail.discogs.community.want}</li>
              <li>Rating Count: {detail.discogs.community.rating?.count}</li>
              <li>Rating Average: {detail.discogs.community.rating?.average}</li>
              <li>Submitter: {detail.discogs.community.submitter?.username}</li>
              <li>Contributors: {(detail.discogs.community.contributors || []).map(c => c.username).join(', ')}</li>
              <li>Status: {detail.discogs.community.status}</li>
              <li>Data Quality: {detail.discogs.community.data_quality}</li>
            </FlexList>
          </Section>
        ) : null}

        {detail.discogs?.notes ? (
          <Section>
            <SectionTitle>Notes</SectionTitle>
            <RawPayload>{detail.discogs.notes}</RawPayload>
          </Section>
        ) : null}

        <ReleaseImages images={detail.discogs?.images || []} />
        <TracklistTable tracklist={detail.discogs?.tracklist || []} />

        {detail.discogs?.videos?.length ? (
          <Section>
            <SectionTitle>Videos</SectionTitle>
            <FlexList>
              {detail.discogs.videos.map((video, index) => (
                <li key={`${video.uri || index}`}>
                  <p>Title: {video.title}</p>
                  <p>
                    URI:{' '}
                    {video.uri ? (
                      <a href={video.uri} target='_blank' rel='noreferrer'>Watch</a>
                    ) : (
                      '—'
                    )}
                  </p>
                  <p>Description: {video.description}</p>
                  <p>Duration: {video.duration}</p>
                </li>
              ))}
            </FlexList>
          </Section>
        ) : null}

        <Section>
          <SectionTitle>Raw Discogs Payload</SectionTitle>
          <RawPayload>{JSON.stringify(detail.discogs, null, 2)}</RawPayload>
        </Section>
      </Section>
    </Container>
  )
}

export default ReleaseDetail
