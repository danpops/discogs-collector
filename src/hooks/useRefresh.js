import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchRefreshOverview,
  fetchRefreshStatus,
  selectActiveJob,
  selectRefreshJobError,
  selectRefreshMessage,
  selectRefreshOverview,
  selectRefreshOverviewError,
  selectRefreshOverviewStatus,
  selectRefreshStartError,
  selectRefreshStartStatus,
  selectRefreshStatusUrl,
  startRefresh
} from '../store/refreshSlice'
import {
  buildActiveJobMeta,
  buildLogEntries,
  buildRecentJobs,
  formatOverviewStats
} from '../lib/refreshViewModel'

const isJobFinished = status => status === 'completed' || status === 'failed'

export default function useRefresh () {
  const dispatch = useDispatch()
  const [day, setDay] = useState('')
  const [force, setForce] = useState(false)
  const [lastCompletedId, setLastCompletedId] = useState(null)

  const activeJob = useSelector(selectActiveJob)
  const statusUrl = useSelector(selectRefreshStatusUrl)
  const lastMessage = useSelector(selectRefreshMessage)
  const startStatus = useSelector(selectRefreshStartStatus)
  const startError = useSelector(selectRefreshStartError)
  const jobError = useSelector(selectRefreshJobError)
  const overview = useSelector(selectRefreshOverview)
  const overviewStatus = useSelector(selectRefreshOverviewStatus)
  const overviewError = useSelector(selectRefreshOverviewError)

  const activeJobId = activeJob?.id
  const activeStatus = activeJob?.status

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

    if (isJobFinished(activeStatus)) {
      poll()
      return undefined
    }

    poll()
    const interval = setInterval(poll, 2000)
    return () => clearInterval(interval)
  }, [dispatch, activeJobId, activeStatus, statusUrl])

  useEffect(() => {
    if (!activeJobId) return
    if (isJobFinished(activeStatus) && lastCompletedId !== activeJobId) {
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

  const logEntries = buildLogEntries(activeJob)
  const recentJobs = buildRecentJobs(overview)
  const overviewCount = formatOverviewStats(overview)
  const activeJobMeta = buildActiveJobMeta(activeJob, statusUrl)

  return {
    day,
    force,
    activeJob,
    lastMessage,
    startStatus,
    startError,
    jobError,
    overview,
    overviewStatus,
    overviewError,
    overviewCount,
    statusUrl,
    logEntries,
    recentJobs,
    activeJobMeta,
    handleSubmit,
    setDay,
    setForce
  }
}
