import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import RefreshPageContent from '../../components/RefreshPage'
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
} from '../../store/refreshSlice'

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

  return (
    <RefreshPageContent
      day={day}
      force={force}
      activeJob={activeJob}
      statusUrl={statusUrl}
      lastMessage={lastMessage}
      startStatus={startStatus}
      startError={startError}
      jobError={jobError}
      overview={overview}
      overviewStatus={overviewStatus}
      overviewError={overviewError}
      onSubmit={handleSubmit}
      onDayChange={setDay}
      onForceChange={setForce}
    />
  )
}

export default RefreshPage
