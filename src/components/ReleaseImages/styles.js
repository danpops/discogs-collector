import styled from 'styled-components'
import colors from '../../lib/colors'

export const ImagesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
  gap: 0.75rem;
`

export const ImageItem = styled.li`
  border: 0.0625rem solid ${colors.border};
  padding: 0.5rem;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const ImagePreview = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
`
