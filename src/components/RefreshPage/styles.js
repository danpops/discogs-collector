import styled from 'styled-components'
import colors from '../../lib/colors'

export const ActionsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 0.5rem;
  align-items: center;
`

export const Divider = styled.hr`
  border: 0;
  border-top: 0.0625rem solid ${colors.tableBorder};
  margin: 0.5rem 0;
`

export const LogPanelContent = styled.div`
  display: grid;
  grid-template-rows: 1fr;
  min-height: 0;
`
