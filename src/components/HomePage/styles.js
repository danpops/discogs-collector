import { Link } from 'react-router-dom'
import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'
import { MetaText, Stack, Subheading } from '../ui'
import { devices } from '../../lib/devices'

export const ReleasesContainer = styled.div`
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: 0.75rem;
  padding: 1.25rem;
  border-radius: 0.75rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: linear-gradient(180deg, ${colors.panelBg}, ${colors.subtleBg});
  height: 100%;
  overflow: hidden;
`

export const ReleaseListContainer = styled.div`
  display: grid;
  gap: 0.75rem;
  overflow-y: auto;
  min-height: 0;

  & ul,
  & ol {
    display: grid;
    gap: 0.6rem;
  }

  & li {
    padding: 0;
    border: 0;
  }
`
export const ReleaseItem = styled(Link)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
  padding: 0.85rem 1rem;
  border-radius: 0.65rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.subtleBg};
  color: ${colors.text};
  font-weight: 600;
  text-decoration: none;
  transition: border-color 150ms ease, color 150ms ease;

  &:hover {
    color: ${colors.link};
    border-color: ${colors.link};
  }
`

export const ViewMoreContainer = styled.div`
  display: grid;
  justify-content: start;
  padding-top: 0.5rem;
  border-top: 0.0625rem solid ${colors.tableBorder};
`

export const SnapshotContent = styled(Stack)`
  gap: 1.25rem;
  grid-template-columns: 1fr;
  grid-template-areas:
    'meta'
    'summary'
    'insights'
    'lists';
  align-content: start;

  @media ${devices.lg} {
    grid-template-columns: 1.5fr 1fr;
    grid-template-areas:
      'meta meta'
      'summary insights'
      'lists lists';
  }
`

export const SnapshotMeta = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  gap: 0.5rem;
  align-items: center;
  width: max-content;
  grid-area: meta;
  padding: 0.65rem 0.85rem;
  border-radius: 0.65rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.subtleBg};
`

export const MetaLabel = styled(MetaText)`
  text-transform: uppercase;
  letter-spacing: 0.05rem;
`

export const MetaBadge = styled.span`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: max-content;
  gap: 0.5rem;
  padding: 0.35rem 0.85rem;
  border-radius: 0.75rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.subtleBg};
  color: ${colors.text};
  font-weight: 600;
`

export const Section = styled.div`
  display: grid;
  gap: 0.85rem;
  padding: 1.1rem;
  border-radius: 0.75rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: linear-gradient(180deg, ${colors.panelBg}, ${colors.subtleBg});
  box-shadow: 0 0.4rem 1.1rem rgba(0, 0, 0, 0.05);
`

export const SummarySection = styled(Section)`
  grid-area: summary;
`

export const InsightsSection = styled(Section)`
  grid-area: insights;
`

export const SectionHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.35rem;
  align-items: start;

  @media ${devices.md} {
    grid-template-columns: 1fr auto;
  }
`

export const SectionTitle = styled(Subheading)`
  margin: 0;
  font-size: ${fontSizes.lg};
`

export const SectionHint = styled(MetaText)`
  justify-self: start;

  @media ${devices.md} {
    justify-self: end;
  }
`

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: 0.85rem;
`

export const StatCard = styled.div`
  display: grid;
  gap: 0.4rem;
  padding: 1.1rem;
  border-radius: 0.65rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: linear-gradient(
    135deg,
    rgba(29, 78, 216, 0.06),
    rgba(21, 128, 61, 0.04)
  );
  box-shadow: 0 0.45rem 1.2rem rgba(0, 0, 0, 0.06);
  min-height: 0;
`

export const StatLabel = styled(MetaText)`
  text-transform: uppercase;
  letter-spacing: 0.05rem;
  font-size: ${fontSizes.sm};
`

export const StatValue = styled.span`
  font-size: ${fontSizes.xl};
  font-weight: 700;
  color: ${colors.text};
  line-height: 1.2;
`

export const InsightGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  gap: 0.85rem;

  @media ${devices.md} {
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  }
`

export const InsightCard = styled.div`
  display: grid;
  gap: 0.4rem;
  padding: 0.95rem;
  border-radius: 0.65rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.panelBg};
  box-shadow: 0 0.35rem 0.95rem rgba(0, 0, 0, 0.05);
`

export const InsightLabel = styled(MetaText)`
  font-size: ${fontSizes.sm};
`

export const InsightValue = styled.span`
  font-weight: 700;
  color: ${colors.text};
  font-size: ${fontSizes.md};
  line-height: 1.3;
`

export const ListGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, minmax(18rem, 1fr));
  gap: 1.1rem;
  grid-area: lists;
  align-content: start;

  @media ${devices.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
`

export const ListSection = styled.div`
  display: grid;
  gap: 0.9rem;
  padding: 1.05rem;
  border-radius: 0.65rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: linear-gradient(180deg, ${colors.panelBg}, ${colors.subtleBg});
  box-shadow: 0 0.4rem 1.1rem rgba(0, 0, 0, 0.05);
  align-content: start;
  grid-template-rows: auto 1fr;
`

export const ListReset = styled.div`
  display: grid;
  gap: 0.6rem;

  & > ol {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.75rem;
  }

  & > ol > li {
    padding: 0;
    border: none;
  }
`

export const RankedItem = styled.div`
  display: grid;
  grid-template-areas:
    'rank details'
    'rank value';
  grid-template-columns: auto 1fr;
  gap: 0.65rem 0.85rem;
  padding: 0.95rem;
  border-radius: 0.65rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.panelBg};
  box-shadow: 0 0.45rem 1.1rem rgba(0, 0, 0, 0.05);
  align-items: center;

  @media ${devices.md} {
    grid-template-columns: auto 1fr auto;
    grid-template-areas: 'rank details value';
    grid-template-rows: 1fr;
  }
`

export const RankBadge = styled.span`
  grid-area: rank;
  display: grid;
  justify-self: start;
  place-items: center;
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 0.7rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.subtleBg};
  font-weight: 700;
  color: ${colors.text};
  font-size: ${fontSizes.md};
`

export const ItemDetails = styled.div`
  grid-area: details;
  display: grid;
  gap: 0.35rem;
  min-width: 0;
`

export const ItemTitle = styled(Link)`
  color: ${colors.text};
  text-decoration: none;
  font-weight: 700;
  font-size: ${fontSizes.md};
  display: grid;

  &:hover {
    color: ${colors.link};
  }
`

export const MetaRow = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: max-content;
  gap: 0.5rem;
  align-items: center;
  justify-content: start;
  row-gap: 0.4rem;
`

export const MetaChip = styled.span`
  display: grid;
  padding: 0.25rem 0.6rem;
  border-radius: 0.65rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.subtleBg};
  color: ${colors.textMuted};
  font-size: ${fontSizes.sm};
`

export const DeltaBadge = styled.span`
  grid-area: value;
  display: grid;
  justify-self: end;
  padding: 0.45rem 0.8rem;
  border-radius: 0.7rem;
  background: ${props =>
    props.$tone === 'positive'
      ? 'rgba(21, 128, 61, 0.12)'
      : props.$tone === 'negative'
      ? 'rgba(185, 28, 28, 0.12)'
      : colors.subtleBg};
  font-weight: 700;
  font-size: ${fontSizes.sm};
`

export const ValueBadge = styled.span`
  display: grid;
  grid-area: value;
  justify-self: end;
  padding: 0.45rem 0.8rem;
  border-radius: 0.75rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: rgba(29, 78, 216, 0.08);
  font-weight: 700;
  color: ${colors.link};
  font-size: ${fontSizes.sm};
  text-align: right;
`

export const TotalValue = styled(MetaText)`
  font-weight: 700;
  color: ${colors.text};
`
