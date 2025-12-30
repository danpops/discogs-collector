import ReleaseDetail from '../ReleaseDetail'
import {
  CustomLink,
  Container,
  HeaderRow,
  PageShell,
  PageWrapper,
  Title
} from '../Layout'

function ReleasePageContent ({ releaseId, status, error, detail }) {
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

export default ReleasePageContent
