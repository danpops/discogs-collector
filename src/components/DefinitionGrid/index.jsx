import PropTypes from 'prop-types'
import { Grid, Item, Label, Value } from './styles'

function DefinitionGrid ({ items }) {
  return (
    <Grid>
      {items.map(({ label, value }) => (
        <Item key={label}>
          <Label>{label}</Label>
          <Value>{value ?? '—'}</Value>
        </Item>
      ))}
    </Grid>
  )
}

DefinitionGrid.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.node
    })
  ).isRequired
}

export default DefinitionGrid
