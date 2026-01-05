import styled from 'styled-components'
import colors from '../../lib/colors'

export const ActionsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 0.6rem;
  align-items: center;
`

export const Divider = styled.hr`
  border: 0;
  border-top: 0.0625rem solid ${colors.tableBorder};
  margin: 0.85rem 0;
`

export const LogPanelContent = styled.div`
  display: grid;
  grid-template-rows: minmax(0, 1fr);
  gap: 0.75rem;
  padding: 0.85rem;
  border-radius: 0.75rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.subtleBg};
  min-height: 0;
`

export const JobCard = styled.div`
  display: grid;
  gap: 0.5rem;
  padding: 0.95rem;
  border-radius: 0.75rem;
  border: 0.0625rem solid ${colors.tableBorder};
  background: ${colors.panelBg};
  box-shadow: 0 0.45rem 1rem rgba(0, 0, 0, 0.05);
`

export const JobMeta = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 0.5rem;
  align-items: center;
`

export const JobsList = styled.div`
  display: grid;
  gap: 0.75rem;

  & ul,
  & ol {
    display: grid;
    gap: 0.75rem;
    margin: 0;
    padding: 0;
  }

  & li {
    padding: 0;
    border: 0;
  }
`
