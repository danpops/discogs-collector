import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const Grid = styled.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  margin: 0;
`

export const Item = styled.div`
  display: grid;
  gap: 0.25rem;
  padding: 0.5rem;
  border: 0.0625rem solid ${colors.tableBorder};
  border-radius: 0.25rem;
  background: ${colors.subtleBg};
`

export const Label = styled.dt`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
`

export const Value = styled.dd`
  margin: 0;
  font-size: ${fontSizes.md};
`
