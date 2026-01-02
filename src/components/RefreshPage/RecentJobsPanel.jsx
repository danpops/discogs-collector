import GridPanel from '../GridPanel'
import GridList from '../GridList'
import { Badge, MetaText, Stack, StatusText } from '../ui'
import { ActionsRow } from './styles'

function RecentJobsPanel ({ recentJobs, overviewStatus, overviewError }) {
  return (
    <GridPanel title='Recent jobs' meta='GET /api/discogs/refresh'>
      {overviewStatus === 'loading' ? (
        <StatusText>Loading jobs…</StatusText>
      ) : null}
      {overviewError ? <StatusText>Error: {overviewError}</StatusText> : null}

      {recentJobs.length ? (
        <GridList
          items={recentJobs}
          getKey={job => job.id}
          renderItem={job => (
            <Stack $gap='0.35rem'>
              <ActionsRow>
                <Badge $status={job.status}>{job.status}</Badge>
                <MetaText>ID: {job.id}</MetaText>
                {job.progressText ? <MetaText>{job.progressText}</MetaText> : null}
                {job.optionsDay && <MetaText>Day: {job.optionsDay}</MetaText>}
                <MetaText>Force: {job.optionsForce}</MetaText>
              </ActionsRow>
              <MetaText as='p'>
                Created: {job.createdAt} | Started: {job.startedAt} | Completed:{' '}
                {job.completedAt}
              </MetaText>
              {job.summaryText && <MetaText as='p'>{job.summaryText}</MetaText>}
            </Stack>
          )}
        />
      ) : (
        <StatusText>No jobs found yet.</StatusText>
      )}
    </GridPanel>
  )
}

export default RecentJobsPanel
