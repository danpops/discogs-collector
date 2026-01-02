import ReleaseImages from '../ReleaseImages'
import TracklistTable from '../TracklistTable'
import GridPanel from '../GridPanel'
import DefinitionGrid from '../DefinitionGrid'
import GridList from '../GridList'
import {
  AlbumArt,
  AlbumGrid,
  AlbumHeading,
  AlbumTitle,
  RawPayload
} from './styles'
import StatsHistoryTable from './StatsHistoryTable'

export default function ReleaseDetail ({ detail }) {
  if (!detail) return null

  const {
    heading,
    detailItems,
    statsHistory,
    tracklist,
    notes,
    formats,
    labels,
    identifiers,
    images
  } = detail

  return (
    <GridPanel>
      <AlbumGrid>
        <AlbumHeading>
          {heading?.imageSrc && (
            <AlbumArt src={heading.imageSrc} alt={heading.title} />
          )}
          <AlbumTitle>
            <h3>{heading?.title}</h3>
            <h4>{heading?.artist}</h4>
            <h5>{heading?.year}</h5>
          </AlbumTitle>
        </AlbumHeading>
        <DefinitionGrid items={detailItems} />
        <StatsHistoryTable rows={statsHistory} />
        <TracklistTable title={null} tracklist={tracklist} />
        {notes && <RawPayload>{notes}</RawPayload>}
        <div>
          <GridList
            key='formats'
            items={formats}
            getKey={fmt => fmt.id}
            renderItem={format => <span>{format.text}</span>}
          />
          <GridList
            key='labels'
            items={labels}
            getKey={label => label.id}
            renderItem={label => <LabelItem label={label} />}
          />
          <GridList
            key='identifiers'
            items={identifiers}
            getKey={identifier => identifier.id}
            renderItem={identifier => <span>{identifier.text}</span>}
          />
        </div>
        <ReleaseImages title={null} images={images} />
      </AlbumGrid>
    </GridPanel>
  )
}
function LabelItem (label) {
  return (
    <>
      {label.text}{' '}
      {label.href ? (
        <a href={label.href} target='_blank' rel='noreferrer'>
          Link
        </a>
      ) : null}
    </>
  )
}
