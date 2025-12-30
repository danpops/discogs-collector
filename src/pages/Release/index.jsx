import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import {
  fetchReleaseById,
  selectReleaseDetail,
  selectReleaseDetailStatus,
  selectReleaseDetailError
} from '../../store/releasesSlice'
import ReleasePageContent from '../../components/ReleasePage'

function ReleasePage () {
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

  return (
    <ReleasePageContent
      releaseId={releaseId}
      status={status}
      error={error}
      detail={detail}
    />
  )
}

export default ReleasePage
