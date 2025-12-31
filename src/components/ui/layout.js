import { Link } from 'react-router-dom'
import styled from 'styled-components'
import fontSizes from '../../lib/fonts'
import colors from '../../lib/colors'

export const PageShell = styled.div`
  height: 100vh;
  max-height: 100vh;
  min-height: 100vh;
  display: grid;
  grid-template-rows: 1fr;
  overflow: hidden;
`

export const PageWrapper = styled.div`
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 1rem;
  padding: 1rem;
  width: 100%;
  box-sizing: border-box;
  height: 100%;
  min-height: 0;
  overflow: hidden;
`

export const ContentGrid = styled.div`
  display: grid;
  grid-auto-rows: minmax(0, 1fr);
  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
  align-content: flex-start;
  gap: 1rem;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: auto;
`

export const PageHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.75rem;
  align-items: center;

  @media (max-width: 40rem) {
    grid-template-columns: 1fr;
    justify-items: start;
  }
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
