import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  fetchDiscogsSnapshot,
  selectDiscogsSnapshot,
  selectDiscogsStatus,
  selectDiscogsError
} from '../../store/discogsSlice'
import {
  fetchReleases,
  selectReleaseListItems,
  selectReleaseList,
  selectReleaseListStatus,
  selectReleaseListError
} from '../../store/releasesSlice'
import {
  Container,
  Section,
  SectionTitle,
  List,
  ListItem,
  Button,
  Meta,
  PageShell,
  ScrollArea
} from './styles'

function HomePage () {
  const dispatch = useDispatch()
  const snapshot = useSelector(selectDiscogsSnapshot)
  const snapshotStatus = useSelector(selectDiscogsStatus)
  const snapshotError = useSelector(selectDiscogsError)
  const releases = useSelector(selectReleaseListItems)
  const releaseListMeta = useSelector(selectReleaseList)
  const releaseStatus = useSelector(selectReleaseListStatus)
  const releaseError = useSelector(selectReleaseListError)
  const hasMore = (releaseListMeta.total || 0) > (releases.length || 0)

  useEffect(() => {
    dispatch(fetchDiscogsSnapshot())
    dispatch(fetchReleases({ page: 1 }))
  }, [dispatch])

  return (
    <PageShell>
      <ScrollArea>
        <Container>
          <Section>
            <SectionTitle>{snapshot?.title || 'Discogs Collection Snapshot'}</SectionTitle>

            {snapshotStatus === 'loading' && <p>Loading snapshot...</p>}
            {snapshotStatus === 'failed' && <p>Error: {snapshotError}</p>}

            {snapshot && (
              <div>
                <p>Date: {snapshot.date}</p>

                <div>
                  <h2>Summary</h2>
                  <List>
                    <ListItem>Total Records Owned: {snapshot.summary?.totalRecordsOwned}</ListItem>
                    <ListItem>Average Record Price: {snapshot.summary?.averageRecordPrice}</ListItem>
                    <ListItem>Median Record Price: {snapshot.summary?.medianRecordPrice}</ListItem>
                    <ListItem>Estimated Floor Value: {snapshot.summary?.estimatedFloorValue}</ListItem>
                  </List>
                </div>

                <div>
                  <h2>Top Valuable</h2>
                  {snapshot.topValuable?.totalValue && <p>Total Value: {snapshot.topValuable.totalValue}</p>}
                  <List as='ol'>
                    {(snapshot.topValuable?.items || []).map(item => (
                      <ListItem as='li' key={item.releaseId}>
                        <Link to={`/releases/${item.releaseId}`}>
                          #{item.rank} {item.artist} - {item.title}
                        </Link>{' '}
                        ({item.year}) - {item.format?.name} x{item.format?.qty} [{item.format?.descriptions}] - Value: {item.value} | Have: {item.have} | Want: {item.want}
                      </ListItem>
                    ))}
                  </List>
                </div>

                <div>
                  <h2>Collection Insights</h2>
                  <List>
                    <ListItem>
                      Most Common Artist: {snapshot.collectionInsights?.mostCommonArtist?.artist} ({snapshot.collectionInsights?.mostCommonArtist?.count})
                    </ListItem>
                    <ListItem>
                      Most Valuable Artist: {snapshot.collectionInsights?.mostValuableArtist?.artist} - {snapshot.collectionInsights?.mostValuableArtist?.value}
                    </ListItem>
                    <ListItem>
                      Highest Average Price Artist: {snapshot.collectionInsights?.highestAveragePriceArtist?.artist} - {snapshot.collectionInsights?.highestAveragePriceArtist?.average}
                    </ListItem>
                    <ListItem>
                      Most Common Format: {snapshot.collectionInsights?.mostCommonFormat?.format} ({snapshot.collectionInsights?.mostCommonFormat?.count})
                    </ListItem>
                  </List>
                </div>
              </div>
            )}
          </Section>

          <Section>
            <SectionTitle>Releases</SectionTitle>
            {releaseStatus === 'loading' && <p>Loading releases...</p>}
            {releaseStatus === 'failed' && <p>Error: {releaseError}</p>}
            <Meta>
              Showing page {releaseListMeta.page} of {Math.ceil((releaseListMeta.total || 0) / (releaseListMeta.pageSize || 1) || 1)}
            </Meta>
            <List>
              {releases.map(release => (
                <ListItem key={release.releaseId}>
                  <Link to={`/releases/${release.releaseId}`}>
                    {release.releaseId} - {release.artist} - {release.title}
                  </Link>{' '}
                  {release.format ? `(${release.format})` : ''}
                </ListItem>
              ))}
            </List>
            {hasMore && (
              <Button
                disabled={releaseStatus === 'loading'}
                onClick={() => dispatch(fetchReleases({ page: (releaseListMeta.page || 1) + 1 }))}
              >
                {releaseStatus === 'loading' ? 'Loading…' : 'View more'}
              </Button>
            )}
          </Section>
        </Container>
      </ScrollArea>
    </PageShell>
  )
}

export default HomePage
