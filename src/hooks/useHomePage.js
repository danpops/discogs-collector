import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  buildCollectionInsightItems,
  buildReleaseItems,
  buildReleasePagination,
  buildSummaryItems,
  buildTopChangeItems,
  buildTopValuableItems,
  fallbackTitle
} from '../lib/homePageViewModel'
import {
  fetchDiscogsSnapshot,
  selectDiscogsError,
  selectDiscogsSnapshot,
  selectDiscogsStatus
} from '../store/discogsSlice'
import {
  fetchReleases,
  selectReleaseList,
  selectReleaseListError,
  selectReleaseListItems,
  selectReleaseListStatus
} from '../store/releasesSlice'

export default function useHomePage () {
  const dispatch = useDispatch()
  const snapshot = useSelector(selectDiscogsSnapshot)
  const snapshotStatus = useSelector(selectDiscogsStatus)
  const snapshotError = useSelector(selectDiscogsError)
  const releases = useSelector(selectReleaseListItems)
  const releaseListMeta = useSelector(selectReleaseList)
  const releaseStatus = useSelector(selectReleaseListStatus)
  const releaseError = useSelector(selectReleaseListError)
  const { page: releasePage, hasMore, metaText: releaseMeta } =
    buildReleasePagination(releaseListMeta, releases.length)

  useEffect(() => {
    dispatch(fetchDiscogsSnapshot())
    dispatch(fetchReleases({ page: 1 }))
  }, [dispatch])

  const handleLoadMore = () => {
    dispatch(fetchReleases({ page: releasePage + 1 }))
  }

  const summaryItems = useMemo(
    () => buildSummaryItems(snapshot),
    [snapshot]
  )
  const collectionInsightItems = useMemo(
    () => buildCollectionInsightItems(snapshot),
    [snapshot]
  )
  const topChangeItems = useMemo(
    () => buildTopChangeItems(snapshot?.topChanges),
    [snapshot]
  )
  const topValuableItems = useMemo(
    () => buildTopValuableItems(snapshot?.topValuable),
    [snapshot]
  )
  const releaseItems = useMemo(
    () => buildReleaseItems(releases),
    [releases]
  )

  return {
    title: snapshot?.title || fallbackTitle,
    snapshotDate: snapshot?.date,
    snapshotStatus,
    snapshotError,
    summaryItems,
    collectionInsightItems,
    topChangeItems,
    topValuableItems,
    topValuableTotal: snapshot?.topValuable?.totalValue,
    releaseMeta,
    releaseItems,
    releaseStatus,
    releaseError,
    hasMore,
    onLoadMore: handleLoadMore
  }
}
