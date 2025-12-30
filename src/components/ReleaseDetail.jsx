import TracklistTable from './TracklistTable'

function ReleaseDetail ({ detail }) {
  if (!detail) return null

  const firstImage = detail.discogs?.images?.[0]

  return (
    <div>
      <p>Artist: {detail.artist}</p>
      <p>Title: {detail.title}</p>
      <p>Year: {detail.year}</p>
      <p>Country: {detail.country}</p>
      <p>
        Format: {detail.format?.name} x{detail.format?.qty} [
        {(detail.format?.descriptions || []).join(', ')}]
      </p>
      <p>Labels: {(detail.labels || []).join(', ')}</p>

      {firstImage && (
        <div>
          <p>Album Art:</p>
          <img src={firstImage.uri} alt={detail.title} />
        </div>
      )}

      <p>Stats:</p>
      <ul>
        <li>Have: {detail.stats?.haveCount}</li>
        <li>Want: {detail.stats?.wantCount}</li>
        <li>Lowest Listing: ${detail.stats?.lowestListing} CAD</li>
        <li>For Sale: {detail.stats?.numForSale}</li>
      </ul>

      {detail.discogs?.notes ? (
        <div>
          <h3>Notes</h3>
          <pre>{detail.discogs.notes}</pre>
        </div>
      ) : null}

      <div>
        <p>Discogs Metadata:</p>
        <ul>
          <li>Release URL: {detail.discogs?.uri}</li>
          <li>Resource URL: {detail.discogs?.resource_url}</li>
          <li>Genres: {(detail.discogs?.genres || []).join(', ')}</li>
          <li>Styles: {(detail.discogs?.styles || []).join(', ')}</li>
          <li>
            Released:{' '}
            {detail.discogs?.released_formatted || detail.discogs?.released}
          </li>
          <li>Format Quantity: {detail.discogs?.format_quantity}</li>
          <li>Lowest Price: ${detail.discogs?.lowest_price} USD</li>
          <li>Number For Sale: {detail.discogs?.num_for_sale}</li>
          <li>Estimated Weight: {detail.discogs?.estimated_weight}</li>
        </ul>

        {detail.discogs?.formats?.length ? (
          <div>
            <h3>Formats</h3>
            <ul>
              {detail.discogs.formats.map((fmt, idx) => (
                <li key={`${fmt.name || 'fmt'}-${idx}`}>
                  {fmt.name} x{fmt.qty} [{(fmt.descriptions || []).join(', ')}]
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {detail.discogs?.identifiers?.length ? (
          <div>
            <h3>Identifiers</h3>
            <ul>
              {detail.discogs.identifiers.map((identifier, idx) => (
                <li key={`${identifier.type || 'id'}-${idx}`}>
                  {identifier.type}{' '}
                  {identifier.description ? `(${identifier.description})` : ''}:{' '}
                  {identifier.value}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {detail.discogs?.community ? (
          <div>
            <h3>Community</h3>
            <ul>
              <li>Have: {detail.discogs.community.have}</li>
              <li>Want: {detail.discogs.community.want}</li>
              <li>Rating Count: {detail.discogs.community.rating?.count}</li>
              <li>
                Rating Average: {detail.discogs.community.rating?.average}
              </li>
            </ul>
          </div>
        ) : null}
        <TracklistTable tracklist={detail.discogs?.tracklist || []} />
      </div>
    </div>
  )
}

export default ReleaseDetail
