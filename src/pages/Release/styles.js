import styled from 'styled-components'
import { Link } from 'react-router-dom'
import colors from '../../lib/colors'

export const PageShell = styled.div`
  height: 100vh;
  display: grid;
  grid-template-rows: 1fr;
  overflow: hidden;
`

export const ScrollArea = styled.div`
  overflow-y: auto;
  display: grid;
`

export const Container = styled.div`
  padding: 1rem;
  display: grid;
  gap: 0.75rem;
  align-content: flex-start;
  overflow: auto;
`

export const BackLink = styled(Link)`
  text-decoration: none;
  color: ${colors.link};
`
