import { formatNumber } from './helpers'

const buildJobProgressText = job => {
  const { progress } = job || {}
  const hasPercent = progress?.percent === 0 || Boolean(progress?.percent)
  if (hasPercent) return `${progress.percent}%`

  const hasCompleted = progress?.completed === 0 || Boolean(progress?.completed)
  if (hasCompleted) return `${progress.completed} done`

  return null
}

const computePercent = activeJob => {
  if (activeJob?.progress?.percent === 0 || activeJob?.progress?.percent) {
    return activeJob.progress.percent
  }

  if (activeJob?.progress?.total) {
    const ratio =
      ((activeJob.progress.completed || 0) / activeJob.progress.total) * 100
    return Math.min(100, Math.round(ratio))
  }

  return null
}

const buildProgressLabel = (activeJob, computedPercent) => {
  if (!activeJob?.progress) return 'No progress reported yet'
  const completed = activeJob.progress.completed ?? 0
  const total = activeJob.progress.total
  const percentText =
    computedPercent === null ? '' : ` (${computedPercent}% complete)`

  if (total) return `${completed} of ${total}${percentText}`
  return `${completed} processed${percentText}`
}

const buildSummaryItems = activeJob =>
  activeJob?.summary
    ? [
        { label: 'Day', value: activeJob.summary.day },
        { label: 'Total', value: activeJob.summary.total },
        { label: 'Updated', value: activeJob.summary.updated },
        { label: 'Skipped', value: activeJob.summary.skipped },
        { label: 'Errors', value: activeJob.summary.errors }
      ]
    : []

const buildLogEntries = activeJob =>
  (activeJob?.log || []).slice(-50).map((entry, index) => {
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

    return {
      id: `${entry.timestamp || 'log'}-${entry.releaseId || index}`,
      timestamp: entry.timestamp || '—',
      indexText: idx,
      status: entry.status,
      statusText,
      message
    }
  })

const buildRecentJobs = overview =>
  (overview?.recent || []).slice(0, 2).map(job => ({
    id: job.id,
    status: job.status,
    progressText: buildJobProgressText(job),
    optionsDay: job.options?.day,
    optionsForce: job.options?.force ? 'true' : 'false',
    createdAt: job.createdAt || '—',
    startedAt: job.startedAt || '—',
    completedAt: job.completedAt || '—',
    summaryText: job.summary
      ? `Summary — total: ${job.summary.total} | updated: ${job.summary.updated} | skipped: ${job.summary.skipped} | errors: ${job.summary.errors}`
      : null
  }))

const buildActiveJobMeta = (activeJob, statusUrl) => {
  const computedPercent = computePercent(activeJob)

  return {
    activeJobId: activeJob?.id,
    activeStatus: activeJob?.status,
    computedPercent,
    progressLabel: buildProgressLabel(activeJob, computedPercent),
    summaryItems: buildSummaryItems(activeJob),
    statusUrl: statusUrl || null,
    createdAt: activeJob?.createdAt || '—',
    startedAt: activeJob?.startedAt || '—',
    completedAt: activeJob?.completedAt || '—',
    optionsText: `Day: ${activeJob?.options?.day || 'latest'} | Force: ${
      activeJob?.options?.force ? 'true' : 'false'
    }`,
    lastRelease: activeJob?.lastReleaseId || activeJob?.lastEvent?.releaseId,
    lastEvent:
      activeJob?.lastEvent?.status || activeJob?.lastEvent?.error || '—',
    errorMessage: activeJob?.error?.message,
    errorStack: activeJob?.error?.stack
  }
}

const formatOverviewStats = overview =>
  overview?.recent?.length ? formatNumber(overview.recent.length) : null

export {
  buildActiveJobMeta,
  buildLogEntries,
  buildRecentJobs,
  buildSummaryItems,
  formatOverviewStats
}
