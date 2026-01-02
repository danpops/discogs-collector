import ReleasePageContent from '../../components/ReleasePage'
import useReleasePage from '../../hooks/useReleasePage'

function ReleasePage () {
  const { releaseId, status, error, detailView } = useReleasePage()

  return (
    <ReleasePageContent
      releaseId={releaseId}
      status={status}
      error={error}
      detail={detailView}
    />
  )
}

export default ReleasePage
