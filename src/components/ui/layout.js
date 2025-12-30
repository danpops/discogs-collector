import { Link } from 'react-router-dom'
import styled from 'styled-components'
import fontSizes from '../../lib/fonts'
import colors from '../../lib/colors'

export const PageShell = styled.div`
  height: 100vh;
  display: grid;
  grid-template-rows: 1fr;
  overflow: hidden;
`

export const PageWrapper = styled.div`
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 1rem;
  padding: 1rem;
  min-height: 0;
  overflow: hidden;
`

export const ContentGrid = styled.div`
  display: grid;
  grid-auto-rows: minmax(0, auto);
  grid-template-columns: 1fr;
  align-content: flex-start;
  gap: 1rem;
  height: 100%;
  min-height: 0;
`

export const PageHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.75rem;
  align-items: center;
`

export const PageTitle = styled.h1`
  margin: 0;
  font-size: ${fontSizes.xl};
`

export const PageLink = styled(Link)`
  color: ${colors.link};
  text-decoration: none;
  font-size: ${fontSizes.sm};
`
