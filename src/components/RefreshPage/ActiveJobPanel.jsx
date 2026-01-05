import GridPanel from '../GridPanel'
import DefinitionGrid from '../DefinitionGrid'
import { Badge, MetaText, ProgressBar, Stack, StatusText, Subheading } from '../ui'
import { ActionsRow, Divider, JobCard } from './styles'

function ActiveJobPanel ({ activeJob, activeJobMeta, jobError }) {
  const {
    activeJobId,
    activeStatus,
    computedPercent,
    progressLabel,
    summaryItems,
    statusUrl,
    createdAt,
    startedAt,
    completedAt,
    optionsText,
    lastRelease,
    lastEvent,
    errorMessage,
    errorStack
  } = activeJobMeta

  return (
    <GridPanel
      title='Active job'
      meta={activeJobId ? `ID: ${activeJobId}` : 'No job running'}
    >
      {jobError ? <StatusText>Error: {jobError}</StatusText> : null}

      {activeJob ? (
        <JobCard>
          <ActionsRow>
            <Badge $status={activeStatus}>{activeStatus}</Badge>
            <MetaText>Created: {createdAt}</MetaText>
            <MetaText>Started: {startedAt}</MetaText>
            <MetaText>Completed: {completedAt}</MetaText>
          </ActionsRow>
          <DefinitionGrid
            items={[
              { label: 'Options', value: optionsText },
              { label: 'Progress', value: progressLabel },
              { label: 'Last release', value: lastRelease || '—' },
              { label: 'Last event', value: lastEvent },
              {
                label: 'Status URL',
                value: statusUrl ? <code>{statusUrl}</code> : '—'
              }
            ]}
          />
          {computedPercent !== null && (
            <Stack $gap='0.35rem'>
              <Subheading>Progress</Subheading>
              <ProgressBar percent={computedPercent} />
              <MetaText>Percent: {computedPercent}%</MetaText>
            </Stack>
          )}
          {summaryItems.length ? (
            <>
              <Divider />
              <Subheading>Summary</Subheading>
              <DefinitionGrid items={summaryItems} />
            </>
          ) : null}

          {errorMessage && (
            <StatusText>
              Error: {errorMessage}
              {errorStack ? ` (${errorStack})` : ''}
            </StatusText>
          )}
        </JobCard>
      ) : (
        <StatusText>
          No active refresh. Start a job to see progress here.
        </StatusText>
      )}
    </GridPanel>
  )
}

export default ActiveJobPanel
