import PropTypes from 'prop-types'
import { ItemList } from '../ui'

function GridList ({ items, ordered, renderItem, getKey }) {
  return (
    <ItemList
      items={items}
      ordered={ordered}
      renderItem={renderItem}
      getKey={getKey}
    />
  )
}

GridList.propTypes = {
  items: PropTypes.array.isRequired,
  ordered: PropTypes.bool,
  renderItem: PropTypes.func.isRequired,
  getKey: PropTypes.func
}

GridList.defaultProps = {
  ordered: false,
  getKey: null
}

export default GridList
