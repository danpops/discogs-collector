import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const PageShell = styled.div`
  height: 100vh;
  display: grid;
  grid-template-rows: 1fr;
  overflow: hidden;
`

export const ScrollArea = styled.div`
  overflow-y: auto;
  display: grid;
`

export const Container = styled.div`
  display: grid;
  gap: 1.25rem;
  padding: 1rem;
`

export const Section = styled.section`
  border: 0.0625rem solid ${colors.border};
  padding: 0.75rem;
  border-radius: 0.25rem;
  background: ${colors.panelBg};
`

export const SectionTitle = styled.h1`
  margin: 0 0 0.75rem;
  font-size: ${fontSizes.xl};
`

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.375rem;
`

export const ListItem = styled.li`
  padding: 0.375rem 0;
  border-bottom: 0.0625rem solid ${colors.tableBorder};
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

export const Meta = styled.p`
  margin: 0 0 0.5rem;
  color: ${colors.textMuted};
`
