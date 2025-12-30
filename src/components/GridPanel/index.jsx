import PropTypes from 'prop-types'
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelMeta,
  PanelTitle
} from '../ui'

function GridPanel ({ title, meta, children }) {
  const hasHeader = title || meta

  return (
    <Panel $hasHeader={hasHeader}>
      {hasHeader
        ? (
          <PanelHeader>
            {title ? <PanelTitle>{title}</PanelTitle> : null}
            {meta ? <PanelMeta>{meta}</PanelMeta> : null}
          </PanelHeader>
          )
        : null}
      <PanelContent>{children}</PanelContent>
    </Panel>
  )
}

GridPanel.propTypes = {
  title: PropTypes.string,
  meta: PropTypes.string,
  children: PropTypes.node
}

GridPanel.defaultProps = {
  title: null,
  meta: null,
  children: null
}

export default GridPanel
