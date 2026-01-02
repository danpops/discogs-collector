import HomePageContent from '../../components/HomePage'
import useHomePage from '../../hooks/useHomePage'

function HomePage () {
  const {
    title,
    snapshotDate,
    snapshotStatus,
    snapshotError,
    summaryItems,
    collectionInsightItems,
    topChangeItems,
    topValuableItems,
    topValuableTotal,
    releaseMeta,
    releaseItems,
    releaseStatus,
    releaseError,
    hasMore,
    onLoadMore
  } = useHomePage()

  return (
    <HomePageContent
      title={title}
      snapshotDate={snapshotDate}
      snapshotStatus={snapshotStatus}
      snapshotError={snapshotError}
      summaryItems={summaryItems}
      collectionInsightItems={collectionInsightItems}
      topChangeItems={topChangeItems}
      topValuableItems={topValuableItems}
      topValuableTotal={topValuableTotal}
      releaseItems={releaseItems}
      releaseMeta={releaseMeta}
      releaseStatus={releaseStatus}
      releaseError={releaseError}
      hasMore={hasMore}
      onLoadMore={onLoadMore}
    />
  )
}

export default HomePage
