import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, Route, Routes, useParams } from 'react-router-dom'
import {
  fetchDiscogsSnapshot,
  selectDiscogsSnapshot,
  selectDiscogsStatus,
  selectDiscogsError
} from './store/discogsSlice'
import {
  fetchReleases,
  fetchReleaseById,
  selectReleaseListItems,
  selectReleaseList,
  selectReleaseListStatus,
  selectReleaseListError,
  selectReleaseDetail,
  selectReleaseDetailStatus,
  selectReleaseDetailError
} from './store/releasesSlice'
import ReleaseDetail from './components/ReleaseDetail'

function HomePage () {
  const dispatch = useDispatch()
  const snapshot = useSelector(selectDiscogsSnapshot)
  const snapshotStatus = useSelector(selectDiscogsStatus)
  const snapshotError = useSelector(selectDiscogsError)
  const releases = useSelector(selectReleaseListItems)
  const releaseListMeta = useSelector(selectReleaseList)
  const releaseStatus = useSelector(selectReleaseListStatus)
  const releaseError = useSelector(selectReleaseListError)
  const hasMore =
    (releaseListMeta.total || 0) > (releases.length || 0)

  useEffect(() => {
    dispatch(fetchDiscogsSnapshot())
    dispatch(fetchReleases({ page: 1 }))
  }, [dispatch])

  return (
    <div>
      <h1>{snapshot?.title || 'Discogs Collection Snapshot'}</h1>

      {snapshotStatus === 'loading' && <p>Loading snapshot...</p>}
      {snapshotStatus === 'failed' && <p>Error: {snapshotError}</p>}

      {snapshot && (
        <div>
          <p>Date: {snapshot.date}</p>

          <section>
            <h2>Summary</h2>
            <ul>
              <li>
                Total Records Owned: {snapshot.summary?.totalRecordsOwned}
              </li>
              <li>
                Average Record Price: {snapshot.summary?.averageRecordPrice}
              </li>
              <li>
                Median Record Price: {snapshot.summary?.medianRecordPrice}
              </li>
              <li>
                Estimated Floor Value: {snapshot.summary?.estimatedFloorValue}
              </li>
            </ul>
          </section>

          <section>
            <h2>Top Valuable</h2>
            {snapshot.topValuable?.totalValue && (
              <p>Total Value: {snapshot.topValuable.totalValue}</p>
            )}
            <ol>
              {(snapshot.topValuable?.items || []).map(item => (
                <li key={item.releaseId}>
                  <Link to={`/releases/${item.releaseId}`}>
                    #{item.rank} {item.artist} - {item.title}
                  </Link>{' '}
                  ({item.year}) - {item.format?.name} x{item.format?.qty} [
                  {item.format?.descriptions}] - Value: {item.value} | Have:{' '}
                  {item.have} | Want: {item.want}
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2>Collection Insights</h2>
            <ul>
              <li>
                Most Common Artist:{' '}
                {snapshot.collectionInsights?.mostCommonArtist?.artist} (
                {snapshot.collectionInsights?.mostCommonArtist?.count})
              </li>
              <li>
                Most Valuable Artist:{' '}
                {snapshot.collectionInsights?.mostValuableArtist?.artist} -{' '}
                {snapshot.collectionInsights?.mostValuableArtist?.value}
              </li>
              <li>
                Highest Average Price Artist:{' '}
                {snapshot.collectionInsights?.highestAveragePriceArtist?.artist}{' '}
                -{' '}
                {
                  snapshot.collectionInsights?.highestAveragePriceArtist
                    ?.average
                }
              </li>
              <li>
                Most Common Format:{' '}
                {snapshot.collectionInsights?.mostCommonFormat?.format} (
                {snapshot.collectionInsights?.mostCommonFormat?.count})
              </li>
            </ul>
          </section>
        </div>
      )}

      <section>
        <h2>Releases</h2>
        {releaseStatus === 'loading' && <p>Loading releases...</p>}
        {releaseStatus === 'failed' && <p>Error: {releaseError}</p>}
        <p>
          Showing page {releaseListMeta.page} of{' '}
          {Math.ceil(
            (releaseListMeta.total || 0) / (releaseListMeta.pageSize || 1) || 1
          )}
        </p>
        <ul>
          {releases.map(release => (
            <li key={release.releaseId}>
              <Link to={`/releases/${release.releaseId}`}>
                {release.releaseId} - {release.artist} - {release.title}
              </Link>{' '}
              {release.format ? `(${release.format})` : ''}
            </li>
          ))}
        </ul>
        {hasMore && (
          <button
            disabled={releaseStatus === 'loading'}
            onClick={() =>
              dispatch(fetchReleases({ page: (releaseListMeta.page || 1) + 1 }))
            }
          >
            {releaseStatus === 'loading' ? 'Loading…' : 'View more'}
          </button>
        )}
      </section>
    </div>
  )
}

function ReleaseDetailPage () {
  const { releaseId } = useParams()
  const dispatch = useDispatch()
  const detail = useSelector(state =>
    selectReleaseDetail(state, Number(releaseId))
  )
  const status = useSelector(state =>
    selectReleaseDetailStatus(state, Number(releaseId))
  )
  const error = useSelector(state =>
    selectReleaseDetailError(state, Number(releaseId))
  )

  useEffect(() => {
    if (!detail) {
      dispatch(fetchReleaseById({ releaseId }))
    }
  }, [dispatch, releaseId, detail])

  return (
    <div>
      <p>
        <Link to='/'>Back</Link>
      </p>
      <h1>Release {releaseId}</h1>
      {status === 'loading' && <p>Loading release...</p>}
      {status === 'failed' && <p>Error: {error}</p>}
      {detail && <ReleaseDetail detail={detail} />}
    </div>
  )
}

function App () {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/releases/:releaseId' element={<ReleaseDetailPage />} />
    </Routes>
  )
}

export default App
