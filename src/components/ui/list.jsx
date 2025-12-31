import PropTypes from 'prop-types'
import styled from 'styled-components'
import colors from '../../lib/colors'

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.375rem;
  overflow-y: auto;
  max-height: 50vh;
  width: 100%;
`

export const ListItem = styled.li`
  padding: 0.375rem 0;
  border-bottom: 0.0625rem solid ${colors.tableBorder};
`

export function ItemList ({ items, ordered, renderItem, getKey }) {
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

ItemList.propTypes = {
  items: PropTypes.array.isRequired,
  ordered: PropTypes.bool,
  renderItem: PropTypes.func.isRequired,
  getKey: PropTypes.func
}

ItemList.defaultProps = {
  ordered: false,
  getKey: null
}
