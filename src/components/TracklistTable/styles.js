import styled from 'styled-components'
import colors from '../../lib/colors'

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  overflow: auto;

  tbody {
    height: 100%;
    min-height: 0;
    overflow-y: scroll;
  }
`

export const TableHeader = styled.tr`
  background: ${colors.subtleBg};
`

export const TableHeadCell = styled.th`
  text-align: left;
  padding: 0.5rem;
  border-bottom: 0.0625rem solid ${colors.border};
`

export const TableRow = styled.tr`
  &:nth-child(even) {
    background: ${colors.altRowBg};
  }

  td {
    padding: 0.5rem;
    border-bottom: 0.0625rem solid ${colors.tableBorder};
  }
`
