import styled from 'styled-components'
import colors from '../../lib/colors'
import { fontSizes } from '../../lib/fonts'

export const FormGrid = styled.form`
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  align-items: end;
`

export const Field = styled.div`
  display: grid;
  gap: 0.35rem;
`

export const Label = styled.label`
  font-size: ${fontSizes.sm};
  color: ${colors.textMuted};
`

export const TextInput = styled.input`
  padding: 0.5rem 0.65rem;
  border: 0.0625rem solid ${colors.mutedBorder};
  border-radius: 0.25rem;
  font-size: ${fontSizes.md};
`

export const CheckboxLabel = styled.label`
  display: grid;
  grid-auto-flow: column;
  align-items: center;
  justify-content: start;
  gap: 0.5rem;
  font-size: ${fontSizes.md};
`
