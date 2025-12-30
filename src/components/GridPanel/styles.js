import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const Panel = styled.section`
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 0.75rem;
  border: 0.0625rem solid ${colors.border};
  padding: 0.75rem;
  border-radius: 0.25rem;
  background: ${colors.panelBg};
  height: 100%;
  min-height: 0;
  overflow: hidden;
`

export const Header = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.5rem;
  align-items: end;
`

export const Title = styled.h2`
  margin: 0;
  font-size: ${fontSizes.lg};
`

export const Meta = styled.span`
  justify-self: end;
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
`

export const Content = styled.div`
  display: grid;
  grid-auto-rows: min-content;
  align-content: start;
  gap: 0.75rem;
  height: 100%;
  min-height: 0;
  overflow: scroll;
`
