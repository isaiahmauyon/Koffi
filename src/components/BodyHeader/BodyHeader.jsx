import coffeeIcon from '../../images/coffe_icon.svg'
import './BodyHeader.css'

export default function BodyHeader() {
  return (
    <div className="body-header">
      <div className="body-badge">
        <span className="body-badge-slashes" aria-hidden="true">//</span>
        <img src={coffeeIcon} className="body-badge-icon" alt="" />
        <span className="body-badge-text">Why Koffi Exists</span>
        <span className="body-badge-slashes" aria-hidden="true">//</span>
      </div>
      <h2 className="body-heading">
        Coffee that gives you <span className="body-highlight">space to breathe</span>
      </h2>
      <p className="body-desc">
        Because great flavour deserves room, and so do you.
      </p>
    </div>
  )
}
