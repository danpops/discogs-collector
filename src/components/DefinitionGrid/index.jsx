import PropTypes from 'prop-types'
import { DefinitionList } from '../ui'

function DefinitionGrid ({ items }) {
  return <DefinitionList items={items} />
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
