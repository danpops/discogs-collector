import { Link } from 'react-router-dom'
import DefinitionGrid from '../DefinitionGrid'
import GridList from '../GridList'
import GridPanel from '../GridPanel'
import { InlineGrid, MetaText, Stack, Subheading } from '../ui'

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
  return (
    <GridPanel>
      {snapshotStatus === 'loading' && <p>Loading snapshot...</p>}
      {snapshotStatus === 'failed' && <p>Error: {snapshotError}</p>}

      {(summaryItems?.length || collectionInsightItems?.length) && (
        <Stack>
          <MetaText as='p'>Date: {snapshotDate}</MetaText>
          <InlineGrid>
            <Subheading>Summary</Subheading>
            <DefinitionGrid items={summaryItems} />
          </InlineGrid>
          <InlineGrid $gap='0.75rem'>
            <Subheading>Collection Insights</Subheading>
            <DefinitionGrid items={collectionInsightItems} />
          </InlineGrid>
          <InlineGrid $gap='0.75rem'>
            <Subheading>Top Changes</Subheading>
            <GridList
              ordered
              items={topChangeItems}
              getKey={item => item.id}
              renderItem={item => <TopChangeItem item={item} />}
            />
          </InlineGrid>
          <InlineGrid $gap='0.75rem'>
            <Subheading>Top Valuable</Subheading>
            {topValuableTotal ? (
              <MetaText as='p'>Total Value: {topValuableTotal}</MetaText>
            ) : null}
            <GridList
              ordered
              items={topValuableItems}
              getKey={item => item.id}
              renderItem={item => <TopValueableItem item={item} />}
            />
          </InlineGrid>
        </Stack>
      )}
    </GridPanel>
  )
}
function TopChangeItem ({ item }) {
  return (
    <>
      <Link to={item.href}>{item.label}</Link>
      {' - '}
      <span style={item.deltaStyle}>{item.deltaText}</span>
    </>
  )
}
function TopValueableItem ({ item }) {
  return (
    <>
      <Link to={item.href}>{item.label}</Link> ({item.year}) - {item.format} -
      Value: ${item.value} (CAD)
    </>
  )
}
