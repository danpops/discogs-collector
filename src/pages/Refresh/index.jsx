import RefreshPageContent from '../../components/RefreshPage'
import useRefresh from '../../hooks/useRefresh'

function RefreshPage () {
  const {
    day,
    force,
    activeJob,
    statusUrl,
    lastMessage,
    startStatus,
    startError,
    jobError,
    overviewStatus,
    overviewError,
    overviewCount,
    logEntries,
    recentJobs,
    activeJobMeta,
    handleSubmit,
    setDay,
    setForce
  } = useRefresh()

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
      overviewStatus={overviewStatus}
      overviewError={overviewError}
      overviewCount={overviewCount}
      logEntries={logEntries}
      recentJobs={recentJobs}
      activeJobMeta={activeJobMeta}
      onSubmit={handleSubmit}
      onDayChange={setDay}
      onForceChange={setForce}
    />
  )
}

export default RefreshPage
