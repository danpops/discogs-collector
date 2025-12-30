import styled from 'styled-components'
import colors from '../../lib/colors'

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.375rem;
  overflow-y: scroll;
`

export const ListItem = styled.li`
  padding: 0.375rem 0;
  border-bottom: 0.0625rem solid ${colors.tableBorder};
`
