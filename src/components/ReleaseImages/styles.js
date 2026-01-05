import styled from 'styled-components'
import colors from '../../lib/colors'

export const ImagesSection = styled.div`
  display: grid;
  gap: 0.75rem;
`

export const ImagesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
  gap: 0.85rem;
`

export const ImageItem = styled.li`
  border: 0.0625rem solid ${colors.border};
  padding: 0.75rem;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  display: grid;
  place-items: center;
  border-radius: 0.65rem;
  background: ${colors.panelBg};
  box-shadow: 0 0.35rem 0.95rem rgba(0, 0, 0, 0.05);
`

export const ImagePreview = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
`
