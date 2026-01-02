import {
  CustomLink,
  Container,
  HeaderRow,
  PageShell,
  PageWrapper,
  Title
} from '../Layout'
import ActiveJobPanel from './ActiveJobPanel'
import JobLogPanel from './JobLogPanel'
import RecentJobsPanel from './RecentJobsPanel'
import RefreshStartPanel from './RefreshStartPanel'

function RefreshPageContent ({
  day,
  force,
  activeJob,
  lastMessage,
  startStatus,
  startError,
  jobError,
  overviewStatus,
  overviewError,
  statusUrl,
  overviewCount,
  logEntries,
  recentJobs,
  activeJobMeta,
  onSubmit,
  onDayChange,
  onForceChange
}) {
  const hasOverview = overviewCount !== null

  return (
    <PageShell>
      <PageWrapper>
        <HeaderRow>
          <Title>Collection Refresh</Title>
          <CustomLink to='/'>
            ← Back to snapshot{hasOverview ? ` (${overviewCount} jobs)` : ''}
          </CustomLink>
        </HeaderRow>
        <Container>
          <RefreshStartPanel
            day={day}
            force={force}
            startStatus={startStatus}
            startError={startError}
            lastMessage={lastMessage}
            statusUrl={statusUrl}
            onSubmit={onSubmit}
            onDayChange={onDayChange}
            onForceChange={onForceChange}
          />
          <RecentJobsPanel
            recentJobs={recentJobs}
            overviewStatus={overviewStatus}
            overviewError={overviewError}
          />
          <ActiveJobPanel
            activeJob={activeJob}
            activeJobMeta={activeJobMeta}
            jobError={jobError}
          />
          <JobLogPanel
            activeJobId={activeJobMeta.activeJobId}
            activeJob={activeJob}
            logEntries={logEntries}
          />
        </Container>
      </PageWrapper>
    </PageShell>
  )
}

export default RefreshPageContent
