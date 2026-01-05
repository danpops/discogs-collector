import GridPanel from '../GridPanel'
import {
  Button,
  CheckboxLabel,
  Field,
  FormGrid,
  Label,
  StatusText,
  TextInput
} from '../ui'
import { ActionsRow, JobCard } from './styles'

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
      <JobCard>
        <FormGrid onSubmit={onSubmit}>
          <Field>
            <Label htmlFor='refresh-day'>
              Snapshot day (YYYY-MM-DD, optional)
            </Label>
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
        {statusUrl ? (
          <StatusText>
            Status URL: <code>{statusUrl}</code>
          </StatusText>
        ) : null}
      </JobCard>
    </GridPanel>
  )
}

export default RefreshStartPanel
