import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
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
import HomePageContent from '../../components/HomePage'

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
  const releasePage = releaseListMeta.page || 1

  useEffect(() => {
    dispatch(fetchDiscogsSnapshot())
    dispatch(fetchReleases({ page: 1 }))
  }, [dispatch])

  const handleLoadMore = () => {
    dispatch(fetchReleases({ page: releasePage + 1 }))
  }

  return (
    <HomePageContent
      snapshot={snapshot}
      snapshotStatus={snapshotStatus}
      snapshotError={snapshotError}
      releases={releases}
      releaseListMeta={releaseListMeta}
      releaseStatus={releaseStatus}
      releaseError={releaseError}
      hasMore={hasMore}
      onLoadMore={handleLoadMore}
    />
  )
}

export default HomePage
