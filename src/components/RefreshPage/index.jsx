import { useMemo } from 'react'
import styled from 'styled-components'
import GridPanel from '../GridPanel'
import DefinitionGrid from '../DefinitionGrid'
import GridList from '../GridList'
import {
  Badge,
  Button,
  CheckboxLabel,
  Field,
  FormGrid,
  Label,
  MetaText,
  ProgressBar,
  Stack,
  StatusText,
  Subheading,
  Table,
  TableCell,
  TableHeadCell,
  TableHeaderRow,
  TableRow,
  TableWrapper,
  TextInput
} from '../ui'
import {
  CustomLink,
  Container,
  HeaderRow,
  PageShell,
  PageWrapper,
  Title
} from '../Layout'
import colors from '../../lib/colors'

const ActionsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, max-content));
  gap: 0.5rem;
  align-items: center;
`

const Divider = styled.hr`
  border: 0;
  border-top: 0.0625rem solid ${colors.tableBorder};
  margin: 0.5rem 0;
`

const LogPanelContent = styled.div`
  display: grid;
  grid-template-rows: 1fr;
  min-height: 0;
`

function RefreshStartPanel ({
  day,
  force,
  startStatus,
  startError,
  lastMessage,
  statusUrl,
  onSubmit,
  onDayChange,
  onForceChange
}) {
  return (
    <GridPanel title='Start a refresh' meta='POST /api/discogs/refresh'>
      <FormGrid onSubmit={onSubmit}>
        <Field>
          <Label htmlFor='refresh-day'>Snapshot day (YYYY-MM-DD, optional)</Label>
          <TextInput
            id='refresh-day'
            type='date'
            value={day}
            onChange={event => onDayChange(event.target.value)}
            placeholder='2024-01-31'
          />
        </Field>

        <Field>
          <CheckboxLabel htmlFor='refresh-force'>
            <input
              id='refresh-force'
              type='checkbox'
              checked={force}
              onChange={event => onForceChange(event.target.checked)}
            />
            Force refresh even if counts are unchanged
          </CheckboxLabel>
        </Field>

        <ActionsRow>
          <Button type='submit' disabled={startStatus === 'loading'}>
            {startStatus === 'loading' ? 'Starting…' : 'Start refresh'}
          </Button>
          <StatusText>
            {startStatus === 'conflict'
              ? 'A refresh is already running; showing that job.'
              : 'Starts a background job and begins polling its status.'}
          </StatusText>
        </ActionsRow>
      </FormGrid>

      {startError ? <StatusText>Error: {startError}</StatusText> : null}
      {lastMessage ? <StatusText>Response: {lastMessage}</StatusText> : null}
      {statusUrl
        ? (
          <StatusText>
            Status URL: <code>{statusUrl}</code>
          </StatusText>
          )
        : null}
    </GridPanel>
  )
}

function RecentJobsPanel ({ recentJobs, overviewStatus, overviewError }) {
  return (
    <GridPanel title='Recent jobs' meta='GET /api/discogs/refresh'>
      {overviewStatus === 'loading'
        ? (
          <StatusText>Loading jobs…</StatusText>
          )
        : null}
      {overviewError ? <StatusText>Error: {overviewError}</StatusText> : null}

      {recentJobs.length
        ? (
          <GridList
            items={recentJobs.slice(0, 2)}
            getKey={job => job.id}
            renderItem={job => (
              <Stack $gap='0.35rem'>
                <ActionsRow>
                  <Badge $status={job.status}>{job.status}</Badge>
                  <MetaText>ID: {job.id}</MetaText>
                  {(() => {
                    const hasPercent =
                    job.progress?.percent === 0 ||
                    Boolean(job.progress?.percent)
                    const hasCompleted =
                    job.progress?.completed === 0 ||
                    Boolean(job.progress?.completed)

                    if (!hasPercent && !hasCompleted) return null
                    return (
                      <MetaText>
                        {hasPercent
                          ? `${job.progress.percent}%`
                          : `${job.progress.completed} done`}
                      </MetaText>
                    )
                  })()}
                  {job.options?.day
                    ? (
                      <MetaText>Day: {job.options.day}</MetaText>
                      )
                    : null}
                  {job.options
                    ? (
                      <MetaText>
                        Force: {job.options.force ? 'true' : 'false'}
                      </MetaText>
                      )
                    : null}
                </ActionsRow>
                <MetaText as='p'>
                  Created: {job.createdAt || '—'} | Started: {job.startedAt || '—'}{' '}
                  | Completed: {job.completedAt || '—'}
                </MetaText>
                {job.summary
                  ? (
                    <MetaText as='p'>
                      Summary — total: {job.summary.total} | updated:{' '}
                      {job.summary.updated} | skipped: {job.summary.skipped} |
                      errors: {job.summary.errors}
                    </MetaText>
                    )
                  : null}
              </Stack>
            )}
          />
          )
        : (
          <StatusText>No jobs found yet.</StatusText>
          )}
    </GridPanel>
  )
}

function ActiveJobPanel ({
  activeJob,
  activeJobId,
  activeStatus,
  computedPercent,
  progressLabel,
  summaryItems,
  statusUrl,
  jobError
}) {
  return (
    <GridPanel
      title='Active job'
      meta={activeJobId ? `ID: ${activeJobId}` : 'No job running'}
    >
      {jobError ? <StatusText>Error: {jobError}</StatusText> : null}

      {activeJob
        ? (
          <Stack $gap='0.5rem'>
            <ActionsRow>
              <Badge $status={activeStatus}>{activeStatus}</Badge>
              <MetaText>Created: {activeJob.createdAt || '—'}</MetaText>
              <MetaText>Started: {activeJob.startedAt || '—'}</MetaText>
              <MetaText>Completed: {activeJob.completedAt || '—'}</MetaText>
            </ActionsRow>

            <DefinitionGrid
              items={[
                {
                  label: 'Options',
                  value: `Day: ${activeJob.options?.day || 'latest'} | Force: ${activeJob.options?.force ? 'true' : 'false'}`
                },
                { label: 'Progress', value: progressLabel },
                {
                  label: 'Last release',
                  value:
                  activeJob.lastReleaseId ||
                  activeJob.lastEvent?.releaseId ||
                  '—'
                },
                {
                  label: 'Last event',
                  value:
                  activeJob.lastEvent?.status ||
                  activeJob.lastEvent?.error ||
                  '—'
                },
                {
                  label: 'Status URL',
                  value: statusUrl ? <code>{statusUrl}</code> : '—'
                }
              ]}
            />

            {computedPercent !== null
              ? (
                <Stack $gap='0.35rem'>
                  <Subheading>Progress</Subheading>
                  <ProgressBar percent={computedPercent} />
                  <MetaText>Percent: {computedPercent}%</MetaText>
                </Stack>
                )
              : null}

            {summaryItems.length
              ? (
                <>
                  <Divider />
                  <Subheading>Summary</Subheading>
                  <DefinitionGrid items={summaryItems} />
                </>
                )
              : null}

            {activeJob.error?.message
              ? (
                <StatusText>
                  Error: {activeJob.error.message}
                  {activeJob.error.stack ? ` (${activeJob.error.stack})` : ''}
                </StatusText>
                )
              : null}
          </Stack>
          )
        : (
          <StatusText>No active refresh. Start a job to see progress here.</StatusText>
          )}
    </GridPanel>
  )
}

function JobLogPanel ({ activeJobId, activeJob, logEntries }) {
  const renderLogRow = (entry, index) => {
    const hasIndex = entry.index === 0 || entry.index
    const idx = hasIndex
      ? `${entry.index}${entry.total ? `/${entry.total}` : ''}`
      : '—'
    const statusText = entry.status ? entry.status.toUpperCase() : '—'
    const release = entry.releaseId ? `Release ${entry.releaseId}` : 'Release'
    const statusLower = entry.status ? entry.status.toLowerCase() : ''
    const message = `${release}${statusLower ? ` ${statusLower}` : ''}${entry.error ? ` – ${entry.error}` : ''}`

    return (
      <TableRow key={`${entry.timestamp || 'log'}-${entry.releaseId || index}`}>
        <TableCell>{entry.timestamp || '—'}</TableCell>
        <TableCell>{idx}</TableCell>
        <TableCell>
          {entry.status
            ? (
              <Badge $status={entry.status}>{statusText}</Badge>
              )
            : (
                '—'
              )}
        </TableCell>
        <TableCell>{message}</TableCell>
      </TableRow>
    )
  }

  return (
    <GridPanel
      title='Job log'
      meta={
        activeJobId ? `${logEntries.length} events tracked` : 'No active job'
      }
    >
      <LogPanelContent>
        {activeJob
          ? (
              logEntries.length
                ? (
                  <TableWrapper>
                    <Table>
                      <thead>
                        <TableHeaderRow>
                          <TableHeadCell $sticky>Time</TableHeadCell>
                          <TableHeadCell $sticky>Index</TableHeadCell>
                          <TableHeadCell $sticky>Status</TableHeadCell>
                          <TableHeadCell $sticky>Detail</TableHeadCell>
                        </TableHeaderRow>
                      </thead>
                      <tbody>{logEntries.map((entry, index) => renderLogRow(entry, index))}</tbody>
                    </Table>
                  </TableWrapper>
                  )
                : (
                  <StatusText>No log entries yet.</StatusText>
                  )
            )
          : (
            <StatusText>Start a refresh to stream log entries.</StatusText>
            )}
      </LogPanelContent>
    </GridPanel>
  )
}

function RefreshPageContent ({
  day,
  force,
  activeJob,
  statusUrl,
  lastMessage,
  startStatus,
  startError,
  jobError,
  overview,
  overviewStatus,
  overviewError,
  onSubmit,
  onDayChange,
  onForceChange
}) {
  const activeJobId = activeJob?.id
  const activeStatus = activeJob?.status
  const logEntries = useMemo(
    () => (activeJob?.log || []).slice(-50),
    [activeJob]
  )
  const recentJobs = useMemo(() => overview?.recent || [], [overview])

  const computedPercent = useMemo(() => {
    if (activeJob?.progress?.percent === 0 || activeJob?.progress?.percent) {
      return activeJob.progress.percent
    }

    if (activeJob?.progress?.total) {
      const ratio =
        ((activeJob.progress.completed || 0) / activeJob.progress.total) * 100
      return Math.min(100, Math.round(ratio))
    }

    return null
  }, [activeJob])

  const progressLabel = useMemo(() => {
    if (!activeJob?.progress) return 'No progress reported yet'
    const completed = activeJob.progress.completed ?? 0
    const total = activeJob.progress.total
    const percentText =
      computedPercent === null ? '' : ` (${computedPercent}% complete)`

    if (total) return `${completed} of ${total}${percentText}`
    return `${completed} processed${percentText}`
  }, [activeJob, computedPercent])

  const summaryItems = activeJob?.summary
    ? [
        { label: 'Day', value: activeJob.summary.day },
        { label: 'Total', value: activeJob.summary.total },
        { label: 'Updated', value: activeJob.summary.updated },
        { label: 'Skipped', value: activeJob.summary.skipped },
        { label: 'Errors', value: activeJob.summary.errors }
      ]
    : []

  return (
    <PageShell>
      <PageWrapper>
        <HeaderRow>
          <Title>Collection Refresh</Title>
          <CustomLink to='/'>← Back to snapshot</CustomLink>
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
            activeJobId={activeJobId}
            activeStatus={activeStatus}
            computedPercent={computedPercent}
            progressLabel={progressLabel}
            summaryItems={summaryItems}
            statusUrl={statusUrl}
            jobError={jobError}
          />

          <JobLogPanel
            activeJobId={activeJobId}
            activeJob={activeJob}
            logEntries={logEntries}
          />
        </Container>
      </PageWrapper>
    </PageShell>
  )
}

export default RefreshPageContent
