import styled from 'styled-components'
import colors from '../../lib/colors'

export const ImagesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 0.75rem;
`

export const ImageItem = styled.li`
  border: 0.0625rem solid ${colors.border};
  padding: 0.5rem;
`

export const ImagePreview = styled.img`
  width: 100%;
  height: auto;
  display: block;
  margin-bottom: 0.5rem;
`
