import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { buildReleaseDetailView } from '../lib/releaseViewModel'
import {
  fetchReleaseById,
  selectReleaseDetail,
  selectReleaseDetailError,
  selectReleaseDetailStatus
} from '../store/releasesSlice'

export default function useReleasePage () {
  const { releaseId } = useParams()
  const dispatch = useDispatch()
  const releaseIdNumber = Number(releaseId)
  const detail = useSelector(state =>
    selectReleaseDetail(state, releaseIdNumber)
  )
  const status = useSelector(state =>
    selectReleaseDetailStatus(state, releaseIdNumber)
  )
  const error = useSelector(state =>
    selectReleaseDetailError(state, releaseIdNumber)
  )

  useEffect(() => {
    if (!detail) {
      dispatch(fetchReleaseById({ releaseId }))
    }
  }, [dispatch, releaseId, detail])

  const detailView = useMemo(
    () => buildReleaseDetailView(detail),
    [detail]
  )

  return {
    releaseId,
    status,
    error,
    detailView
  }
}
