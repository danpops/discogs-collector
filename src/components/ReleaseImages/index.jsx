import { Container } from '../Layout'
import { Subheading } from '../ui'
import { ImagesList, ImageItem, ImagePreview } from './styles'

function ReleaseImages ({ images = [], title = 'Images' }) {
  if (!images.length) return null

  return (
    <Container>
      {title ? <Subheading as='h3'>{title}</Subheading> : null}
      <ImagesList>
        {images.map((img, idx) => (
          <ImageItem key={img.resource_url || img.uri || idx}>
            <ImagePreview src={img.uri} alt={img.type || 'image'} />
          </ImageItem>
        ))}
      </ImagesList>
    </Container>
  )
}

export default ReleaseImages
