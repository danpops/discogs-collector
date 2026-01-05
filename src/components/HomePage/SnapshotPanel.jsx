import colors from '../../lib/colors'
import { formatPrice } from '../../lib/helpers'
import GridList from '../GridList'
import GridPanel from '../GridPanel'
import {
  DeltaBadge,
  InsightCard,
  InsightGrid,
  InsightLabel,
  InsightValue,
  ItemDetails,
  ItemTitle,
  ListGrid,
  ListReset,
  ListSection,
  MetaBadge,
  MetaChip,
  MetaLabel,
  MetaRow,
  RankBadge,
  RankedItem,
  SectionHeader,
  SectionHint,
  SectionTitle,
  SnapshotContent,
  SnapshotMeta,
  StatCard,
  StatLabel,
  StatValue,
  SummaryGrid,
  TotalValue,
  ValueBadge,
  InsightsSection,
  SummarySection
} from './styles'

export default function SnapshotPanel ({
  snapshotStatus,
  snapshotError,
  snapshotDate,
  summaryItems,
  collectionInsightItems,
  topChangeItems,
  topValuableItems,
  topValuableTotal
}) {
  const hasSnapshot = summaryItems?.length || collectionInsightItems?.length

  return (
    <GridPanel>
      {snapshotStatus === 'loading' && <p>Loading snapshot...</p>}
      {snapshotStatus === 'failed' && <p>Error: {snapshotError}</p>}

      {hasSnapshot && (
        <SnapshotContent>
          <SnapshotMeta>
            <MetaLabel>Snapshot Date</MetaLabel>
            <MetaBadge>{snapshotDate}</MetaBadge>
          </SnapshotMeta>

          <SummarySection>
            <SectionHeader>
              <SectionTitle>Summary</SectionTitle>
              <SectionHint>At-a-glance collection health</SectionHint>
            </SectionHeader>
            <SummaryGrid>
              {summaryItems.map(({ label, value }, idx) => (
                <StatCard key={`${label}-${idx}`}>
                  <StatLabel>{label}</StatLabel>
                  <StatValue>{value ?? '—'}</StatValue>
                </StatCard>
              ))}
            </SummaryGrid>
          </SummarySection>

          <InsightsSection>
            <SectionHeader>
              <SectionTitle>Collection Insights</SectionTitle>
              <SectionHint>Leading artists and formats</SectionHint>
            </SectionHeader>
            <InsightGrid>
              {collectionInsightItems.map(({ label, value }, idx) => (
                <InsightCard key={`${label}-${idx}`}>
                  <InsightLabel>{label}</InsightLabel>
                  <InsightValue>{value ?? '—'}</InsightValue>
                </InsightCard>
              ))}
            </InsightGrid>
          </InsightsSection>

          <ListGrid>
            <ListSection>
              <SectionHeader>
                <SectionTitle>Top Changes</SectionTitle>
                <SectionHint>Biggest moves since yesterday</SectionHint>
              </SectionHeader>
              <ListReset>
                <GridList
                  ordered
                  items={topChangeItems}
                  getKey={item => item.id}
                  renderItem={(item, index) => (
                    <TopChangeItem item={item} index={index} />
                  )}
                />
              </ListReset>
            </ListSection>

            <ListSection>
              <SectionHeader>
                <SectionTitle>Top Valuable</SectionTitle>
                {topValuableTotal ? (
                  <TotalValue>Total Value: {formatPrice(topValuableTotal)}</TotalValue>
                ) : null}
              </SectionHeader>
              <ListReset>
                <GridList
                  ordered
                  items={topValuableItems}
                  getKey={item => item.id}
                  renderItem={(item, index) => (
                    <TopValueableItem item={item} index={index} />
                  )}
                />
              </ListReset>
            </ListSection>
          </ListGrid>
        </SnapshotContent>
      )}
    </GridPanel>
  )
}
function TopChangeItem ({ item, index }) {
  const tone =
    item?.deltaStyle?.color === colors.positive
      ? 'positive'
      : item?.deltaStyle?.color === colors.negative
        ? 'negative'
        : 'neutral'

  return (
    <RankedItem>
      <RankBadge aria-hidden='true'>{index + 1}</RankBadge>
      <ItemDetails>
        <ItemTitle to={item.href}>{item.label}</ItemTitle>
      </ItemDetails>
      <DeltaBadge $tone={tone} style={item.deltaStyle}>
        {item.deltaText}
      </DeltaBadge>
    </RankedItem>
  )
}
function TopValueableItem ({ item, index }) {
  return (
    <RankedItem>
      <RankBadge aria-hidden='true'>{index + 1}</RankBadge>
      <ItemDetails>
        <ItemTitle to={item.href}>{item.label}</ItemTitle>
        <MetaRow>
          <MetaChip>{item.year}</MetaChip>
          <MetaChip>{item.format}</MetaChip>
        </MetaRow>
      </ItemDetails>
      <ValueBadge>Value: {item.value} (CAD)</ValueBadge>
    </RankedItem>
  )
}
