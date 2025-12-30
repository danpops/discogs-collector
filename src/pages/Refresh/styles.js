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
`
export const Container = styled.div`
  display: grid;
  grid-template-rows: repeat(4, minmax(0, auto));
  grid-template-columns: 1fr;
  row-gap: 1rem;
  align-content: flex-start;
  height: 100%;
  min-height: 0;
  overflow: hidden;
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

export const LogList = styled.div`
  display: grid;
  grid-auto-flow: row;
  grid-auto-rows: auto;
  gap: 0.25rem;
  height: 100%;
  min-height: 0;
  overflow-y: scroll;
`

export const LogItem = styled.div`
  display: grid;
  grid-template-rows: repeat(2, minmax(0, auto));
`

export const LogMeta = styled.div`
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(8rem, max-content));
  gap: 0.5rem;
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
