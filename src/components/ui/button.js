import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const Button = styled.button`
  padding: 0.55rem 1rem;
  border: 0.0625rem solid ${colors.mutedBorder};
  background: ${colors.subtleBg};
  font-weight: 600;
  cursor: pointer;
  border-radius: 0.25rem;
  font-size: ${fontSizes.md};

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`
