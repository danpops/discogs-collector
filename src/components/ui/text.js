import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const Subheading = styled.h3`
  margin: 0;
  font-size: ${fontSizes.md};
`

export const MetaText = styled.span`
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
`

export const StatusText = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
`
