import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import GridPanel from '../../components/GridPanel'
import DefinitionGrid from '../../components/DefinitionGrid'
import GridList from '../../components/GridList'
import {
  fetchRefreshOverview,
  fetchRefreshStatus,
  selectActiveJob,
  selectRefreshJobError,
  selectRefreshJobStatus,
  selectRefreshMessage,
  selectRefreshOverview,
  selectRefreshOverviewError,
  selectRefreshOverviewStatus,
  selectRefreshStartError,
  selectRefreshStartStatus,
  selectRefreshStatusUrl,
  startRefresh
} from '../../store/refreshSlice'
import {
  Form,
  Field,
  Label,
  Input,
  CheckboxLabel,
  Button,
  StatusText,
  ProgressTrack,
  ProgressFill,
  InlineStack,
  SectionHeader,
  LogPanelContent,
  LogTableWrapper,
  LogTable,
  LogHeadCell,
  LogRow,
  LogCell,
  MetaText,
  Badge,
  ActionsRow,
  Divider
} from './styles'
import {
  CustomLink,
  Container,
  HeaderRow,
  PageShell,
  PageWrapper,
  Title
} from '../../components/Layout'

function RefreshPage () {
  const dispatch = useDispatch()
  const [day, setDay] = useState('')
  const [force, setForce] = useState(false)
  const [lastCompletedId, setLastCompletedId] = useState(null)

  const activeJob = useSelector(selectActiveJob)
  const statusUrl = useSelector(selectRefreshStatusUrl)
  const lastMessage = useSelector(selectRefreshMessage)
  const startStatus = useSelector(selectRefreshStartStatus)
  const startError = useSelector(selectRefreshStartError)
  const jobStatus = useSelector(selectRefreshJobStatus)
  const jobError = useSelector(selectRefreshJobError)
  const overview = useSelector(selectRefreshOverview)
  const overviewStatus = useSelector(selectRefreshOverviewStatus)
  const overviewError = useSelector(selectRefreshOverviewError)

  const activeJobId = activeJob?.id
  const activeStatus = activeJob?.status
  const logEntries = (activeJob?.log || []).slice(-50)
  const recentJobs = overview?.recent || []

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

  useEffect(() => {
    dispatch(fetchRefreshOverview({ limit: 8 }))
    const interval = setInterval(
      () => dispatch(fetchRefreshOverview({ limit: 8 })),
      10000
    )
    return () => clearInterval(interval)
  }, [dispatch])

  useEffect(() => {
    if (startStatus === 'conflict' && statusUrl && !activeJob) {
      dispatch(fetchRefreshStatus({ statusUrl }))
    }
  }, [dispatch, startStatus, statusUrl, activeJob])

  useEffect(() => {
    if (!activeJobId) return undefined

    const poll = () =>
      dispatch(fetchRefreshStatus({ jobId: activeJobId, statusUrl }))
    const isFinished = activeStatus === 'completed' || activeStatus === 'failed'

    if (isFinished) {
      poll()
      return undefined
    }

    poll()
    const interval = setInterval(poll, 2000)
    return () => clearInterval(interval)
  }, [dispatch, activeJobId, activeStatus, statusUrl])

  useEffect(() => {
    if (!activeJobId) return
    const isFinished = activeStatus === 'completed' || activeStatus === 'failed'
    if (isFinished && lastCompletedId !== activeJobId) {
      dispatch(fetchRefreshOverview({ limit: 8 }))
      setLastCompletedId(activeJobId)
    }
  }, [dispatch, activeJobId, activeStatus, lastCompletedId])

  const handleSubmit = event => {
    event.preventDefault()
    dispatch(
      startRefresh({
        day: day || undefined,
        force
      })
    )
  }

  const renderLogRow = (entry, index) => {
    const hasIndex = entry.index === 0 || entry.index
    const idx = hasIndex
      ? `${entry.index}${entry.total ? `/${entry.total}` : ''}`
      : '—'
    const statusText = entry.status ? entry.status.toUpperCase() : '—'
    const release = entry.releaseId ? `Release ${entry.releaseId}` : 'Release'
    const statusLower = entry.status ? entry.status.toLowerCase() : ''
    const message = `${release}${statusLower ? ` ${statusLower}` : ''}${
      entry.error ? ` – ${entry.error}` : ''
    }`

    return (
      <LogRow key={`${entry.timestamp || 'log'}-${entry.releaseId || index}`}>
        <LogCell>{entry.timestamp || '—'}</LogCell>
        <LogCell>{idx}</LogCell>
        <LogCell>
          {entry.status ? (
            <Badge $status={entry.status}>{statusText}</Badge>
          ) : (
            '—'
          )}
        </LogCell>
        <LogCell>{message}</LogCell>
      </LogRow>
    )
  }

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
          <GridPanel title='Start a refresh' meta='POST /api/discogs/refresh'>
            <Form onSubmit={handleSubmit}>
              <Field>
                <Label htmlFor='refresh-day'>
                  Snapshot day (YYYY-MM-DD, optional)
                </Label>
                <Input
                  id='refresh-day'
                  type='date'
                  value={day}
                  onChange={event => setDay(event.target.value)}
                  placeholder='2024-01-31'
                />
              </Field>

              <Field>
                <CheckboxLabel htmlFor='refresh-force'>
                  <input
                    id='refresh-force'
                    type='checkbox'
                    checked={force}
                    onChange={event => setForce(event.target.checked)}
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
            </Form>

            {startError ? <StatusText>Error: {startError}</StatusText> : null}
            {lastMessage ? (
              <StatusText>Response: {lastMessage}</StatusText>
            ) : null}
            {statusUrl ? (
              <StatusText>
                Status URL: <code>{statusUrl}</code>
              </StatusText>
            ) : null}
          </GridPanel>

          <GridPanel title='Recent jobs' meta='GET /api/discogs/refresh'>
            {overviewStatus === 'loading' ? (
              <StatusText>Loading jobs…</StatusText>
            ) : null}
            {overviewError ? (
              <StatusText>Error: {overviewError}</StatusText>
            ) : null}

            {recentJobs.length ? (
              <GridList
                items={recentJobs.slice(0, 2)}
                getKey={job => job.id}
                renderItem={job => (
                  <InlineStack>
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
                      {job.options?.day ? (
                        <MetaText>Day: {job.options.day}</MetaText>
                      ) : null}
                      {job.options ? (
                        <MetaText>
                          Force: {job.options.force ? 'true' : 'false'}
                        </MetaText>
                      ) : null}
                    </ActionsRow>
                    <MetaText>
                      Created: {job.createdAt || '—'} | Started:{' '}
                      {job.startedAt || '—'} | Completed:{' '}
                      {job.completedAt || '—'}
                    </MetaText>
                    {job.summary ? (
                      <MetaText>
                        Summary — total: {job.summary.total} | updated:{' '}
                        {job.summary.updated} | skipped: {job.summary.skipped} |
                        errors: {job.summary.errors}
                      </MetaText>
                    ) : null}
                  </InlineStack>
                )}
              />
            ) : (
              <StatusText>No jobs found yet.</StatusText>
            )}
          </GridPanel>

          <GridPanel
            title='Active job'
            meta={activeJobId ? `ID: ${activeJobId}` : 'No job running'}
          >
            {jobError ? <StatusText>Error: {jobError}</StatusText> : null}

            {activeJob ? (
              <InlineStack>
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
                      value: `Day: ${activeJob.options?.day ||
                        'latest'} | Force: ${
                        activeJob.options?.force ? 'true' : 'false'
                      }`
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

                {computedPercent !== null ? (
                  <InlineStack>
                    <SectionHeader>Progress</SectionHeader>
                    <ProgressTrack>
                      <ProgressFill $percent={computedPercent} />
                    </ProgressTrack>
                    <MetaText>Percent: {computedPercent}%</MetaText>
                  </InlineStack>
                ) : null}

                {summaryItems.length ? (
                  <>
                    <Divider />
                    <SectionHeader>Summary</SectionHeader>
                    <DefinitionGrid items={summaryItems} />
                  </>
                ) : null}

                {activeJob.error?.message ? (
                  <StatusText>
                    Error: {activeJob.error.message}
                    {activeJob.error.stack ? ` (${activeJob.error.stack})` : ''}
                  </StatusText>
                ) : null}
              </InlineStack>
            ) : (
              <StatusText>
                No active refresh. Start a job to see progress here.
              </StatusText>
            )}
          </GridPanel>

          <GridPanel
            title='Job log'
            meta={
              activeJobId
                ? `${logEntries.length} events tracked`
                : 'No active job'
            }
          >
            <LogPanelContent>
              {activeJob ? (
                logEntries.length ? (
                  <LogTableWrapper>
                    <LogTable>
                      <thead>
                        <tr>
                          <LogHeadCell>Time</LogHeadCell>
                          <LogHeadCell>Index</LogHeadCell>
                          <LogHeadCell>Status</LogHeadCell>
                          <LogHeadCell>Detail</LogHeadCell>
                        </tr>
                      </thead>
                      <tbody>
                        {logEntries.map((entry, index) =>
                          renderLogRow(entry, index)
                        )}
                      </tbody>
                    </LogTable>
                  </LogTableWrapper>
                ) : (
                  <StatusText>No log entries yet.</StatusText>
                )
              ) : (
                <StatusText>Start a refresh to stream log entries.</StatusText>
              )}
            </LogPanelContent>
          </GridPanel>
        </Container>
      </PageWrapper>
    </PageShell>
  )
}

export default RefreshPage
