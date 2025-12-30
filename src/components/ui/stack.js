import styled from 'styled-components'

export const Stack = styled.div`
  display: grid;
  gap: ${props => props.$gap || '0.75rem'};
  align-content: start;
  grid-auto-rows: minmax(0, auto);
`

export const InlineGrid = styled(Stack)`
  gap: ${props => props.$gap || '0.5rem'};
`

export const InlineStack = styled(Stack)`
  grid-auto-flow: column;
  grid-auto-columns: max-content;
  align-items: center;
  justify-content: start;
  gap: ${props => props.$gap || '0.5rem'};
`
