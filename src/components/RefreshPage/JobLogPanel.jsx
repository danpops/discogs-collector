import GridPanel from '../GridPanel'
import {
  Badge,
  StatusText,
  Table,
  TableCell,
  TableHeadCell,
  TableHeaderRow,
  TableRow,
  TableWrapper
} from '../ui'
import { LogPanelContent } from './styles'

function JobLogPanel ({ activeJobId, activeJob, logEntries }) {
  return (
    <GridPanel
      title='Job log'
      meta={
        activeJobId ? `${logEntries.length} events tracked` : 'No active job'
      }
    >
      <LogPanelContent>
        {activeJob ? (
          logEntries.length ? (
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
                <tbody>
                  {logEntries.map(entry => (
                    <TableRow key={entry.id}>
                      <TableCell>{entry.timestamp}</TableCell>
                      <TableCell>{entry.indexText}</TableCell>
                      <TableCell>
                        {entry.status ? (
                          <Badge $status={entry.status}>
                            {entry.statusText}
                          </Badge>
                        ) : (
                          '—'
                        )}
                      </TableCell>
                      <TableCell>{entry.message}</TableCell>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            </TableWrapper>
          ) : (
            <StatusText>No log entries yet.</StatusText>
          )
        ) : (
          <StatusText>Start a refresh to stream log entries.</StatusText>
        )}
      </LogPanelContent>
    </GridPanel>
  )
}

export default JobLogPanel
