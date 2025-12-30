import styled from 'styled-components'
import colors from '../../lib/colors'

export const ProgressTrack = styled.div`
  height: 0.75rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.subtleBg};
  border-radius: 0.25rem;
  overflow: hidden;
`

export const ProgressFill = styled.div`
  height: 100%;
  width: ${props => Math.min(100, Math.max(0, props.$percent || 0))}%;
  background: ${colors.link};
  transition: width 0.3s ease;
`

export function ProgressBar ({ percent }) {
  return (
    <ProgressTrack>
      <ProgressFill $percent={percent} />
    </ProgressTrack>
  )
}
