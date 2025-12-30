import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const PanelStack = styled.div`
  display: grid;
  gap: 0.75rem;
`

export const Subheading = styled.h3`
  margin: 0;
  font-size: ${fontSizes.md};
`

export const InlineGrid = styled.div`
  display: grid;
  gap: 0.5rem;
`

export const Meta = styled.p`
  margin: 0 0 0.5rem;
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
`

export const Button = styled.button`
  margin-top: 0.75rem;
  padding: 0.5rem 0.75rem;
  border: 0.0625rem solid ${colors.mutedBorder};
  background: ${colors.subtleBg};
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`
