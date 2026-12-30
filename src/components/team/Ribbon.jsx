import './ribbon.scss'

/** The pink banner with notched ends. */
function Ribbon({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`ribbon ${className}`.trim()}>{children}</Tag>
}

export default Ribbon
