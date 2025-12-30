import { Table, TableHeadCell, TableHeader, TableRow } from './styles'

function TracklistTable ({ tracklist = [] }) {
  if (!tracklist.length) return null

  return (
    <div>
      <h3>Tracklist</h3>
      <Table>
        <thead>
          <TableHeader>
            <TableHeadCell>Pos</TableHeadCell>
            <TableHeadCell>Type</TableHeadCell>
            <TableHeadCell>Title</TableHeadCell>
            <TableHeadCell>Duration</TableHeadCell>
          </TableHeader>
        </thead>
        <tbody>
          {tracklist.map((track, index) => (
            <TableRow key={`${track.position || index}-${track.title || index}`}>
              <td>{track.position}</td>
              <td>{track.type_}</td>
              <td>{track.title}</td>
              <td>{track.duration}</td>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

export default TracklistTable
