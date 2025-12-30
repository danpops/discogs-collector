import PropTypes from 'prop-types'
import { Panel, Header, Title, Meta, Content } from './styles'

function GridPanel ({ title, meta, children }) {
  return (
    <Panel>
      <Header>
        <Title>{title}</Title>
        {meta ? <Meta>{meta}</Meta> : null}
      </Header>
      <Content>{children}</Content>
    </Panel>
  )
}

GridPanel.propTypes = {
  title: PropTypes.string.isRequired,
  meta: PropTypes.string,
  children: PropTypes.node
}

GridPanel.defaultProps = {
  meta: null,
  children: null
}

export default GridPanel
