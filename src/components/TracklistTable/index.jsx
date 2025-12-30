import { Container } from '../Layout'
import {
  Subheading,
  Table,
  TableCell,
  TableHeadCell,
  TableHeaderRow,
  TableRow,
  TableWrapper
} from '../ui'

function TracklistTable ({ tracklist = [], title = 'Tracklist' }) {
  if (!tracklist.length) return null

  return (
    <Container>
      {title ? <Subheading as='h3'>{title}</Subheading> : null}
      <TableWrapper>
        <Table>
          <thead>
            <TableHeaderRow>
              <TableHeadCell>Pos</TableHeadCell>
              <TableHeadCell>Title</TableHeadCell>
              <TableHeadCell>Duration</TableHeadCell>
            </TableHeaderRow>
          </thead>
          <tbody>
            {tracklist.map((track, index) => (
              <TableRow
                key={`${track.position || index}-${track.title || index}`}
              >
                <TableCell>{track.position}</TableCell>
                <TableCell>{track.title}</TableCell>
                <TableCell>{track.duration}</TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </TableWrapper>
    </Container>
  )
}

export default TracklistTable
