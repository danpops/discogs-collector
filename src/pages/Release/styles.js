import styled from 'styled-components'
import { Link } from 'react-router-dom'
import colors from '../../lib/colors'

export const Container = styled.div`
  padding: 1rem;
  display: grid;
  gap: 0.75rem;
`

export const BackLink = styled(Link)`
  text-decoration: none;
  color: ${colors.link};
`
