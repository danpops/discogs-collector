import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const TableWrapper = styled.div`
  border: 0.0625rem solid ${colors.tableBorder};
  border-radius: 0.25rem;
  min-height: 0;
  overflow: auto;
`

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: ${fontSizes.sm};
`

export const TableHeaderRow = styled.tr`
  background: ${colors.subtleBg};
`

export const TableHeadCell = styled.th`
  background: ${colors.panelBg};
  color: ${colors.textMuted};
  text-align: left;
  padding: 0.35rem 0.5rem;
  border-bottom: 0.0625rem solid ${colors.tableBorder};
  position: ${props => (props.$sticky ? 'sticky' : 'static')};
  top: ${props => (props.$sticky ? 0 : 'auto')};
`

export const TableRow = styled.tr`
  &:nth-child(even) {
    background: ${colors.altRowBg};
  }
`

export const TableCell = styled.td`
  padding: 0.35rem 0.5rem;
  vertical-align: top;
  color: ${colors.text};
  border-bottom: 0.0625rem solid ${colors.tableBorder};
`
