import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const AlbumGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
  gap: 1rem;
  align-content: start;
  grid-auto-flow: row dense;
`
export const AlbumHeading = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: start;
  grid-column: 1 / -1;
  padding: 1rem;
  border-radius: 0.75rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: linear-gradient(180deg, ${colors.panelBg}, ${colors.subtleBg});
  box-shadow: 0 0.45rem 1.05rem rgba(0, 0, 0, 0.05);
`

export const AlbumTitle = styled.div`
  display: grid;
  gap: 0.3rem;
  align-content: start;

  h3,
  h4,
  h5 {
    margin: 0;
  }

  h3 {
    font-size: ${fontSizes.lg};
  }

  h4 {
    font-size: ${fontSizes.md};
    color: ${colors.textMuted};
    font-weight: 600;
  }

  h5 {
    font-size: ${fontSizes.sm};
    color: ${colors.textMuted};
  }
`

export const AlbumSection = styled.div`
  display: grid;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 0.75rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.panelBg};
  box-shadow: 0 0.45rem 1.05rem rgba(0, 0, 0, 0.05);
  align-content: start;
`

export const AlbumWideSection = styled(AlbumSection)`
  grid-column: 1 / -1;
`

export const AlbumArt = styled.img`
  width: 100%;
  max-width: 12rem;
  height: auto;
  border: 0.0625rem solid ${colors.border};
  border-radius: 0.5rem;
  background: ${colors.subtleBg};
  box-shadow: 0 0.4rem 0.9rem rgba(0, 0, 0, 0.05);
`

export const RawPayload = styled.pre`
  grid-column: 1 / -1;
  white-space: pre-wrap;
  word-break: break-word;
  background: ${colors.codeBg};
  padding: 1rem;
  border: 0.0625rem solid ${colors.border};
  border-radius: 0.65rem;
  margin: 0;
`
