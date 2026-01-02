import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const Panel = styled.section`
  display: grid;
  grid-template-rows: ${props => (props.$hasHeader ? 'auto 1fr' : '1fr')};
  gap: 0.75rem;
  border: 0.0625rem solid ${colors.border};
  padding: 0.75rem;
  border-radius: 0.25rem;
  background: ${colors.panelBg};
  align-items: flex-start;
  min-width: 0;
  min-height: 0;
`

export const PanelHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.5rem;
  align-items: end;

  @media (max-width: 40rem) {
    grid-template-columns: 1fr;
    justify-items: start;
    align-items: start;
  }
`

export const PanelTitle = styled.h2`
  margin: 0;
  font-size: ${fontSizes.lg};
`

export const PanelMeta = styled.span`
  justify-self: end;
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
`

export const PanelContent = styled.div`
  display: grid;
  grid-auto-rows: minmax(0, auto);
  align-items: flex-start;
  align-content: flex-start;
  gap: 0.75rem;
  overflow: auto;
  min-height: 0;
  max-height: 100%;
  width: 100%;
`
