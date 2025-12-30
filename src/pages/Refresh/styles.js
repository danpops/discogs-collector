import styled from 'styled-components'
import { Link } from 'react-router-dom'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

const statusColors = {
  completed: colors.statusCompletedBg,
  failed: colors.statusFailedBg,
  running: colors.statusRunningBg,
  pending: colors.statusPendingBg
}

export const PageShell = styled.div`
  display: grid;
  grid-template-rows: auto 1fr;
  overflow: hidden;
  height: 100%;
  min-height: 0;
`
export const PageWrapper = styled.div`
  display: grid;
  grid-auto-rows: 1fr;
  align-self: flex-start;
  height: 100%;
  min-height: 0;
  overflow: hidden;
`
export const Container = styled.div`
  display: grid;
  grid-template-rows: repeat(4, auto);
  grid-template-columns: 1fr;
  row-gap: 1rem;
  align-items: flex-start;
`
export const HeaderRow = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.75rem;
  align-items: center;
`

export const Title = styled.h1`
  margin: 0;
  font-size: ${fontSizes.xl};
`

export const BackLink = styled(Link)`
  color: ${colors.link};
  text-decoration: none;
  font-size: ${fontSizes.sm};
`

export const Form = styled.form`
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  align-items: end;
`

export const Field = styled.div`
  display: grid;
  gap: 0.35rem;
`

export const Label = styled.label`
  font-size: ${fontSizes.sm};
  color: ${colors.textMuted};
`

export const Input = styled.input`
  padding: 0.5rem 0.65rem;
  border: 0.0625rem solid ${colors.mutedBorder};
  border-radius: 0.25rem;
  font-size: ${fontSizes.md};
`

export const CheckboxLabel = styled.label`
  display: grid;
  grid-auto-flow: column;
  align-items: center;
  justify-content: start;
  gap: 0.5rem;
  font-size: ${fontSizes.md};
`

export const Button = styled.button`
  padding: 0.55rem 1rem;
  border: 0.0625rem solid ${colors.mutedBorder};
  background: ${colors.subtleBg};
  font-weight: 600;
  cursor: pointer;
  border-radius: 0.25rem;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`

export const StatusText = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
`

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

export const InlineStack = styled.div`
  display: grid;
  gap: 0.35rem;
`

export const SectionHeader = styled.h3`
  margin: 0;
  font-size: ${fontSizes.md};
`

export const LogPanelContent = styled.div`
  display: grid;
  grid-template-rows: minmax(0, 1fr);
  align-content: stretch;
  height: 100%;
  min-height: 0;
`

export const LogTableWrapper = styled.div`
  height: 100%;
  min-height: 0;
  overflow: scroll;
  border: 0.0625rem solid ${colors.tableBorder};
  border-radius: 0.25rem;
`

export const LogTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: ${fontSizes.sm};
`

export const LogHeadCell = styled.th`
  position: sticky;
  top: 0;
  background: ${colors.panelBg};
  color: ${colors.textMuted};
  text-align: left;
  padding: 0.35rem 0.5rem;
  border-bottom: 0.0625rem solid ${colors.tableBorder};
`

export const LogRow = styled.tr`
  border-bottom: 0.0625rem solid ${colors.tableBorder};
`

export const LogCell = styled.td`
  padding: 0.35rem 0.5rem;
  vertical-align: top;
  color: ${colors.text};
`

export const MetaText = styled.span`
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
`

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

export const ActionsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, max-content));
  gap: 0.5rem;
  align-items: center;
`

export const Divider = styled.hr`
  border: 0;
  border-top: 0.0625rem solid ${colors.tableBorder};
  margin: 0.5rem 0;
`
