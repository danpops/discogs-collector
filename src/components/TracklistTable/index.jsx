import { Table, TableHeadCell, TableHeader, TableRow } from './styles'

function TracklistTable ({ tracklist = [], title = 'Tracklist' }) {
  if (!tracklist.length) return null

  return (
    <div>
      {title ? <h3>{title}</h3> : null}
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
            <TableRow
              key={`${track.position || index}-${track.title || index}`}
            >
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
