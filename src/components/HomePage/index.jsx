import {
  CustomLink,
  Container,
  HeaderRow,
  PageShell,
  PageWrapper,
  Title
} from '../Layout'
import ReleasesPanel from './ReleasesPanel'
import SnapshotPanel from './SnapshotPanel'

export default function HomePageContent ({
  title,
  snapshotDate,
  snapshotStatus,
  snapshotError,
  summaryItems,
  collectionInsightItems,
  topChangeItems,
  topValuableItems,
  topValuableTotal,
  releaseItems,
  releaseMeta,
  releaseStatus,
  releaseError,
  hasMore,
  onLoadMore
}) {
  return (
    <PageShell>
      <PageWrapper>
        <HeaderRow>
          <Title>{title}</Title>
          <CustomLink to='/refresh'>Go To Refresh</CustomLink>
        </HeaderRow>
        <Container>
          <SnapshotPanel
            snapshotStatus={snapshotStatus}
            snapshotError={snapshotError}
            snapshotDate={snapshotDate}
            summaryItems={summaryItems}
            collectionInsightItems={collectionInsightItems}
            topChangeItems={topChangeItems}
            topValuableItems={topValuableItems}
            topValuableTotal={topValuableTotal}
          />

          <ReleasesPanel
            releaseMeta={releaseMeta}
            releaseStatus={releaseStatus}
            releaseError={releaseError}
            releaseItems={releaseItems}
            hasMore={hasMore}
            onLoadMore={onLoadMore}
          />
        </Container>
      </PageWrapper>
    </PageShell>
  )
}
