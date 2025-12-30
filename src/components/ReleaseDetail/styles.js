import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const Container = styled.div`
  display: grid;
  gap: 1rem;
`

export const Section = styled.section`
  border: 0.0625rem solid ${colors.border};
  padding: 0.75rem;
`

export const SectionTitle = styled.h3`
  margin: 0 0 0.5rem;
  font-size: ${fontSizes.lg};
`

export const FlexList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.375rem;
`

export const StatList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.25rem;
`

export const AlbumArt = styled.img`
  width: 15rem;
  height: auto;
  margin-top: 0.5rem;
  display: block;
`

export const RawPayload = styled.pre`
  white-space: pre-wrap;
  word-break: break-word;
  background: ${colors.codeBg};
  padding: 0.5rem;
  border: 0.0625rem solid ${colors.border};
`
