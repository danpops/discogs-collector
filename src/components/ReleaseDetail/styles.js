import styled from 'styled-components'
import colors from '../../lib/colors'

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
  grid-template-rows: auto 1fr;
  align-items: start;
  width: 100%;
  min-width: 0;

  @media (max-width: 48rem) {
    grid-template-columns: 1fr;
  }
`
export const AlbumGrid = styled.div`
  display: grid;
  grid-template-rows: repeat(auto-fit, minmax(0, 1fr));
  row-gap: 1rem;
`
export const AlbumHeading = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  grid-template-rows: 1fr;
  justify-self: flex-start;
  column-gap: 1rem;
`
export const AlbumTitle = styled.div`
  display: grid;
  grid-template-rows: repeat(3, minmax(0, auto));
  align-content: flex-start;

  h3,
  h4,
  h5 {
    margin: 0;
  }
`
