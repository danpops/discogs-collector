import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import {
  fetchReleaseById,
  selectReleaseDetail,
  selectReleaseDetailStatus,
  selectReleaseDetailError
} from '../../store/releasesSlice'
import ReleaseDetail from '../../components/ReleaseDetail'
import { Container, BackLink, PageShell, ScrollArea } from './styles'

function ReleasePage () {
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
    <PageShell>
      <Container>
        <ScrollArea>
          <BackLink to='/'>Back</BackLink>
          <h1>Release {releaseId}</h1>
          {status === 'loading' && <p>Loading release...</p>}
          {status === 'failed' && <p>Error: {error}</p>}
          {detail && <ReleaseDetail detail={detail} />}
        </ScrollArea>
      </Container>
    </PageShell>
  )
}

export default ReleasePage
