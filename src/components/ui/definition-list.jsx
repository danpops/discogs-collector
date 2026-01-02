import PropTypes from 'prop-types'
import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'
import { devices } from '../../lib/devices'

export const DefinitionGrid = styled.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(auto, 1fr));
  margin: 0;
  width: 100%;

  @media ${devices.md} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-rows: minmax(0, 1fr);
    align-content: flex-start;
  }
`

export const DefinitionItem = styled.div`
  display: grid;
  gap: 0.25rem;
  padding: 0.5rem;
  border: 0.0625rem solid ${colors.tableBorder};
  border-radius: 0.25rem;
  background: ${colors.subtleBg};
  align-content: space-between;
  min-width: 0;
`

export const DefinitionLabel = styled.dt`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSizes.md};
`

export const DefinitionValue = styled.dd`
  margin: 0;
  font-size: ${fontSizes.md};
`

function DefinitionList ({ items }) {
  return (
    <DefinitionGrid>
      {items.map(({ label, value }, idx) => (
        <DefinitionItem key={`${label}-${idx}`}>
          <DefinitionLabel>{label}</DefinitionLabel>
          <DefinitionValue>{value ?? '—'}</DefinitionValue>
        </DefinitionItem>
      ))}
    </DefinitionGrid>
  )
}

DefinitionList.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.node
    })
  ).isRequired
}

export default DefinitionList
