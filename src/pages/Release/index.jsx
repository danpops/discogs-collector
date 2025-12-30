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
import {
  CustomLink,
  Container,
  HeaderRow,
  PageShell,
  PageWrapper,
  Title
} from '../../components/Layout'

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
      <PageWrapper>
        <HeaderRow>
          <Title>Release {releaseId}</Title>
          <CustomLink to='/'>← Back</CustomLink>
        </HeaderRow>
        <Container>
          {status === 'loading' && <p>Loading release...</p>}
          {status === 'failed' && <p>Error: {error}</p>}
          {detail && <ReleaseDetail detail={detail} />}
        </Container>
      </PageWrapper>
    </PageShell>
  )
}

export default ReleasePage
