import PropTypes from 'prop-types'
import { List, ListItem } from './styles'

function GridList ({ items, ordered, renderItem, getKey }) {
  const ListElement = ordered ? 'ol' : 'ul'
  const keyGetter = getKey || ((item, index) => item?.id || index)

  return (
    <List as={ListElement}>
      {items.map((item, index) => (
        <ListItem as='li' key={keyGetter(item, index)}>
          {renderItem(item, index)}
        </ListItem>
      ))}
    </List>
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
