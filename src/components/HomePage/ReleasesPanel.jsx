import { Link } from 'react-router-dom'
import GridList from '../GridList'
import GridPanel from '../GridPanel'
import { Button } from '../ui'
import {
  ReleaseListContainer,
  ReleasesContainer,
  ReleaseItem,
  ViewMoreContainer
} from './styles'

export default function ReleasesPanel ({
  releaseMeta,
  releaseStatus,
  releaseError,
  releaseItems,
  hasMore,
  onLoadMore
}) {
  return (
    <GridPanel title='Releases' meta={releaseMeta}>
      {releaseStatus === 'loading' && <p>Loading releases...</p>}
      {releaseStatus === 'failed' && <p>Error: {releaseError}</p>}
      <ReleasesContainer>
        <ReleaseListContainer>
          <GridList
            items={releaseItems}
            getKey={release => release.id}
            renderItem={item => <ReleaseItem to={item.href}>{item.label}</ReleaseItem>}
          />
        </ReleaseListContainer>
        <ViewMoreContainer>
          {hasMore && (
            <Button disabled={releaseStatus === 'loading'} onClick={onLoadMore}>
              {releaseStatus === 'loading' ? 'Loading…' : 'View more'}
            </Button>
          )}
        </ViewMoreContainer>
      </ReleasesContainer>
    </GridPanel>
  )
}
