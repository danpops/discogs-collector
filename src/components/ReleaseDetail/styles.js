import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const Container = styled.div`
  display: grid;
  gap: 1rem;
`

export const AlbumArt = styled.img`
  width: 100%;
  max-width: 12rem;
  height: auto;
  border: 0.0625rem solid ${colors.border};
  border-radius: 0.25rem;
  background: ${colors.subtleBg};
`

export const RawPayload = styled.pre`
  white-space: pre-wrap;
  word-break: break-word;
  background: ${colors.codeBg};
  padding: 0.5rem;
  border: 0.0625rem solid ${colors.border};
  border-radius: 0.25rem;
  margin: 0;
`

export const InfoGrid = styled.div`
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  align-items: start;

  @media (max-width: 48rem) {
    grid-template-columns: 1fr;
  }
`

export const InlineGrid = styled.div`
  display: grid;
  gap: 0.5rem;
`

export const Subheading = styled.h4`
  margin: 0;
  font-size: ${fontSizes.md};
`
