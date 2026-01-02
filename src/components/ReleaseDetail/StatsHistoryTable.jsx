import {
  Subheading,
  Table,
  TableCell,
  TableHeadCell,
  TableHeaderRow,
  TableRow,
  TableWrapper
} from '../ui'

export default function StatsHistoryTable ({ rows = [] }) {
  if (!rows.length) return null

  return (
    <div>
      <Subheading>Daily stats history</Subheading>
      <TableWrapper>
        <Table>
          <thead>
            <TableHeaderRow>
              <TableHeadCell>Date</TableHeadCell>
              <TableHeadCell>Have</TableHeadCell>
              <TableHeadCell>Want</TableHeadCell>
              <TableHeadCell>Lowest listing</TableHeadCell>
              <TableHeadCell>For sale</TableHeadCell>
              <TableHeadCell>Δ vs prior day</TableHeadCell>
            </TableHeaderRow>
          </thead>
          <tbody>
            {rows.map(entry => (
              <TableRow key={entry.id}>
                <TableCell>{entry.day}</TableCell>
                <TableCell>{entry.have}</TableCell>
                <TableCell>{entry.want}</TableCell>
                <TableCell>{entry.lowestListing}</TableCell>
                <TableCell>{entry.numForSale}</TableCell>
                <TableCell style={entry.deltaStyle}>
                  {entry.deltaText}
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </TableWrapper>
    </div>
  )
}
