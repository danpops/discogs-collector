import { ImagesList, ImageItem, ImagePreview } from './styles'

function ReleaseImages ({ images = [], title = 'Images' }) {
  if (!images.length) return null

  return (
    <div>
      {title ? <h3>{title}</h3> : null}
      <ImagesList>
        {images.map((img, idx) => (
          <ImageItem key={img.resource_url || img.uri || idx}>
            <ImagePreview
              src={img.uri150 || img.uri}
              alt={img.type || 'image'}
            />
            <p>Type: {img.type}</p>
            <p>
              URI:{' '}
              {img.uri
                ? (
                  <a href={img.uri} target='_blank' rel='noreferrer'>
                    View
                  </a>
                  )
                : (
                    '—'
                  )}
            </p>
            <p>
              Resource:{' '}
              {img.resource_url
                ? (
                  <a href={img.resource_url} target='_blank' rel='noreferrer'>
                    View
                  </a>
                  )
                : (
                    '—'
                  )}
            </p>
            <p>
              Thumbnail:{' '}
              {img.uri150
                ? (
                  <a href={img.uri150} target='_blank' rel='noreferrer'>
                    View
                  </a>
                  )
                : (
                    '—'
                  )}
            </p>
            <p>
              Size: {img.width}x{img.height}
            </p>
          </ImageItem>
        ))}
      </ImagesList>
    </div>
  )
}

export default ReleaseImages
