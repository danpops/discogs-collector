import { Link } from 'react-router-dom'
import GridPanel from '../GridPanel'
import DefinitionGrid from '../DefinitionGrid'
import GridList from '../GridList'
import { Button, InlineGrid, MetaText, Stack, Subheading } from '../ui'
import {
  CustomLink,
  Container,
  HeaderRow,
  PageShell,
  PageWrapper,
  Title
} from '../Layout'
import {
  ReleaseListContainer,
  ReleasesContainer,
  ViewMoreContainer
} from './styles'
import colors from '../../lib/colors'
import { formatDelta } from '../../lib/helpers'

function HomePageContent ({
  snapshot,
  snapshotStatus,
  snapshotError,
  releases,
  releaseListMeta,
  releaseStatus,
  releaseError,
  hasMore,
  onLoadMore
}) {
  const releasePage = releaseListMeta?.page || 1
  const releasePageSize = releaseListMeta?.pageSize || 1
  const releaseTotal = releaseListMeta?.total || 0
  const totalPages = Math.max(1, Math.ceil(releaseTotal / releasePageSize))
  const releaseMeta = `Showing page ${releasePage} of ${totalPages}`
  const summaryItems = [
    {
      label: 'Total Albums Owned',
      value: snapshot.summary?.totalRecordsOwned
    },
    {
      label: 'Average Record Price',
      value: `$${snapshot.summary?.averageRecordPrice} (${formatDelta(
        snapshot?.summary?.averageRecordPriceChange?.lastDay.delta
      )})`
    },
    {
      label: 'Median Record Price',
      value: `$${snapshot.summary?.medianRecordPrice} (${formatDelta(
        snapshot?.summary?.medianRecordPriceChange?.lastDay.delta
      )})`
    },
    {
      label: 'Estimated Floor Value',
      value: `$${snapshot.summary?.estimatedFloorValue} (${formatDelta(
        snapshot?.summary?.estimatedFloorValueChange?.lastDay.delta
      )})`
    }
  ]
  const collectionInsightItems = [
    {
      label: 'Most Common Artist',
      value: snapshot.collectionInsights?.mostCommonArtist
        ? `${snapshot.collectionInsights.mostCommonArtist.artist} (${snapshot.collectionInsights.mostCommonArtist.count})`
        : null
    },
    {
      label: 'Most Valuable Artist',
      value: snapshot.collectionInsights?.mostValuableArtist
        ? `${snapshot.collectionInsights.mostValuableArtist.artist} - $${snapshot.collectionInsights.mostValuableArtist.value} (CAD)`
        : null
    },
    {
      label: 'Highest Average Price Artist',
      value: snapshot.collectionInsights?.highestAveragePriceArtist
        ? `${snapshot.collectionInsights.highestAveragePriceArtist.artist} - $${snapshot.collectionInsights.highestAveragePriceArtist.average} (CAD)`
        : null
    },
    {
      label: 'Most Common Format',
      value: snapshot.collectionInsights?.mostCommonFormat
        ? `${snapshot.collectionInsights.mostCommonFormat.format} (${snapshot.collectionInsights.mostCommonFormat.count})`
        : null
    }
  ]

  return (
    <PageShell>
      <PageWrapper>
        <HeaderRow>
          <Title>{snapshot?.title || 'Discogs Collection Snapshot'}</Title>
          <CustomLink to='/refresh'>Go To Refresh</CustomLink>
        </HeaderRow>
        <Container>
          <GridPanel>
            {snapshotStatus === 'loading' && <p>Loading snapshot...</p>}
            {snapshotStatus === 'failed' && <p>Error: {snapshotError}</p>}

            {snapshot && (
              <Stack>
                <MetaText as='p'>Date: {snapshot.date}</MetaText>
                <InlineGrid>
                  <Subheading>Summary</Subheading>
                  <DefinitionGrid items={summaryItems} />
                </InlineGrid>
                <InlineGrid $gap='0.75rem'>
                  <Subheading>Collection Insights</Subheading>
                  <DefinitionGrid items={collectionInsightItems} />
                </InlineGrid>
                <InlineGrid $gap='0.75rem'>
                  <Subheading>Top Changes</Subheading>
                  <GridList
                    ordered
                    items={snapshot.topChanges?.items || []}
                    getKey={item => item.releaseId}
                    renderItem={(item, idx) => {
                      const deltaColor =
                        item.delta > 0
                          ? colors.positive
                          : item.delta < 0
                          ? colors.negative
                          : null
                      return (
                        <>
                          <Link to={`/releases/${item.releaseId}`}>
                            #{idx + 1} {item.artist} - {item.title}
                          </Link>{' - '}
                          <span
                            style={
                              deltaColor
                                ? { color: deltaColor, fontWeight: 600 }
                                : {}
                            }
                          >
                            {formatDelta(item.delta)}
                          </span>
                        </>
                      )
                    }}
                  />
                </InlineGrid>
                <InlineGrid $gap='0.75rem'>
                  <Subheading>Top Valuable</Subheading>
                  {snapshot.topValuable?.totalValue ? (
                    <MetaText as='p'>
                      Total Value: {snapshot.topValuable.totalValue}
                    </MetaText>
                  ) : null}
                  <GridList
                    ordered
                    items={snapshot.topValuable?.items || []}
                    getKey={item => item.releaseId}
                    renderItem={item => (
                      <>
                        <Link to={`/releases/${item.releaseId}`}>
                          #{item.rank} {item.artist} - {item.title}
                        </Link>{' '}
                        ({item.year}) - {item.format?.name} - Value: $
                        {item.value} (CAD)
                      </>
                    )}
                  />
                </InlineGrid>
              </Stack>
            )}
          </GridPanel>

          <GridPanel title='Releases' meta={releaseMeta}>
            {releaseStatus === 'loading' && <p>Loading releases...</p>}
            {releaseStatus === 'failed' && <p>Error: {releaseError}</p>}
            <ReleasesContainer>
              <ReleaseListContainer>
                <GridList
                  items={releases}
                  getKey={release => release.releaseId}
                  renderItem={release => (
                    <Link to={`/releases/${release.releaseId}`}>
                      {release.artist} - {release.title}
                    </Link>
                  )}
                />
              </ReleaseListContainer>
              <ViewMoreContainer>
                {hasMore && (
                  <Button
                    disabled={releaseStatus === 'loading'}
                    onClick={onLoadMore}
                  >
                    {releaseStatus === 'loading' ? 'Loading…' : 'View more'}
                  </Button>
                )}
              </ViewMoreContainer>
            </ReleasesContainer>
          </GridPanel>
        </Container>
      </PageWrapper>
    </PageShell>
  )
}

export default HomePageContent
