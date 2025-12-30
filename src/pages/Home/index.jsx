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
import GridPanel from '../../components/GridPanel'
import DefinitionGrid from '../../components/DefinitionGrid'
import GridList from '../../components/GridList'
import {
  Container,
  PageShell,
  ScrollArea,
  PanelStack,
  Subheading,
  InlineGrid,
  Meta,
  Button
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

  const releasePage = releaseListMeta.page || 1
  const releasePageSize = releaseListMeta.pageSize || 1
  const releaseTotal = releaseListMeta.total || 0
  const totalPages = Math.max(1, Math.ceil(releaseTotal / releasePageSize))
  const releaseMeta = `Showing page ${releasePage} of ${totalPages}`

  return (
    <PageShell>
      <ScrollArea>
        <Container>
          <GridPanel title={snapshot?.title || 'Discogs Collection Snapshot'}>
            {snapshotStatus === 'loading' && <p>Loading snapshot...</p>}
            {snapshotStatus === 'failed' && <p>Error: {snapshotError}</p>}

            {snapshot && (
              <PanelStack>
                <Meta>Date: {snapshot.date}</Meta>

                <InlineGrid>
                  <Subheading>Summary</Subheading>
                  <DefinitionGrid
                    items={[
                      {
                        label: 'Total Records Owned',
                        value: snapshot.summary?.totalRecordsOwned
                      },
                      {
                        label: 'Average Record Price',
                        value: snapshot.summary?.averageRecordPrice
                      },
                      {
                        label: 'Median Record Price',
                        value: snapshot.summary?.medianRecordPrice
                      },
                      {
                        label: 'Estimated Floor Value',
                        value: snapshot.summary?.estimatedFloorValue
                      }
                    ]}
                  />
                </InlineGrid>

                <InlineGrid>
                  <Subheading>Top Valuable</Subheading>
                  {snapshot.topValuable?.totalValue
                    ? (
                      <Meta>Total Value: {snapshot.topValuable.totalValue}</Meta>
                      )
                    : null}
                  <GridList
                    ordered
                    items={snapshot.topValuable?.items || []}
                    getKey={item => item.releaseId}
                    renderItem={item => (
                      <>
                        <Link to={`/releases/${item.releaseId}`}>
                          #{item.rank} {item.artist} - {item.title}
                        </Link>{' '}
                        ({item.year}) - {item.format?.name} x{item.format?.qty}{' '}
                        [{item.format?.descriptions}] - Value: {item.value} |
                        Have: {item.have} | Want: {item.want}
                      </>
                    )}
                  />
                </InlineGrid>

                <InlineGrid>
                  <Subheading>Collection Insights</Subheading>
                  <DefinitionGrid
                    items={[
                      {
                        label: 'Most Common Artist',
                        value: snapshot.collectionInsights?.mostCommonArtist
                          ? `${snapshot.collectionInsights.mostCommonArtist.artist} (${snapshot.collectionInsights.mostCommonArtist.count})`
                          : null
                      },
                      {
                        label: 'Most Valuable Artist',
                        value: snapshot.collectionInsights?.mostValuableArtist
                          ? `${snapshot.collectionInsights.mostValuableArtist.artist} - ${snapshot.collectionInsights.mostValuableArtist.value}`
                          : null
                      },
                      {
                        label: 'Highest Average Price Artist',
                        value: snapshot.collectionInsights
                          ?.highestAveragePriceArtist
                          ? `${snapshot.collectionInsights.highestAveragePriceArtist.artist} - ${snapshot.collectionInsights.highestAveragePriceArtist.average}`
                          : null
                      },
                      {
                        label: 'Most Common Format',
                        value: snapshot.collectionInsights?.mostCommonFormat
                          ? `${snapshot.collectionInsights.mostCommonFormat.format} (${snapshot.collectionInsights.mostCommonFormat.count})`
                          : null
                      }
                    ]}
                  />
                </InlineGrid>
              </PanelStack>
            )}
          </GridPanel>

          <GridPanel title='Releases' meta={releaseMeta}>
            {releaseStatus === 'loading' && <p>Loading releases...</p>}
            {releaseStatus === 'failed' && <p>Error: {releaseError}</p>}
            <GridList
              items={releases}
              getKey={release => release.releaseId}
              renderItem={release => (
                <>
                  <Link to={`/releases/${release.releaseId}`}>
                    {release.releaseId} - {release.artist} - {release.title}
                  </Link>{' '}
                  {release.format ? `(${release.format})` : ''}
                </>
              )}
            />
            {hasMore && (
              <Button
                disabled={releaseStatus === 'loading'}
                onClick={() =>
                  dispatch(fetchReleases({ page: releasePage + 1 }))}
              >
                {releaseStatus === 'loading' ? 'Loading…' : 'View more'}
              </Button>
            )}
          </GridPanel>
        </Container>
      </ScrollArea>
    </PageShell>
  )
}

export default HomePage
