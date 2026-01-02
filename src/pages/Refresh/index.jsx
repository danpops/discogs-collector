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
    overview,
    overviewStatus,
    overviewError,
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
