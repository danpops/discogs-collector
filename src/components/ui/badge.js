import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

const statusColors = {
  completed: colors.statusCompletedBg,
  failed: colors.statusFailedBg,
  running: colors.statusRunningBg,
  pending: colors.statusPendingBg
}

export const Badge = styled.span`
  display: inline-grid;
  align-items: center;
  justify-items: center;
  padding: 0.2rem 0.5rem;
  border-radius: 0.25rem;
  background: ${props => statusColors[props.$status] || colors.subtleBg};
  border: 0.0625rem solid ${colors.mutedBorder};
  font-size: ${fontSizes.sm};
  text-transform: capitalize;
`
