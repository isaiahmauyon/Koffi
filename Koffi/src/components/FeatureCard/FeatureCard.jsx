import './FeatureCard.css'
import figureCalm from '../../images/Figure.png'
import figureFuss from '../../images/Figure-1.png'
import figureComfort from '../../images/Figure-2.png'

export default function FeatureCard() {
  return (
    <div className="cards-container">
      <div className="cards-list">
        {/* Card 1 */}
        <div className="card-item-wrapper item-1">
          <div className="card card-1">
            <div className="card-content">
              <h3 className="card-title">Crafted for Calm</h3>
              <p className="card-description">
                Blends designed for people who want ritual without rush.
              </p>
            </div>
            <div className="card-img-wrapper">
              <img src={figureCalm} alt="Hands forming a heart" />
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="card-item-wrapper item-2">
          <div className="card card-2">
            <div className="card-content">
              <h3 className="card-title">Flavour Without the Fuss</h3>
              <p className="card-description">
                Smooth, bold taste minus the noise and crowded café energy.
              </p>
            </div>
            <div className="card-img-wrapper">
              <img src={figureFuss} alt="Hands spelling peace sign" />
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="card-item-wrapper item-3">
          <div className="card card-3">
            <div className="card-content">
              <h3 className="card-title">Comfort in Every Cup</h3>
              <p className="card-description">
                A soothing brew for all who prefer breathing room over bustle.
              </p>
            </div>
            <div className="card-img-wrapper">
              <img src={figureComfort} alt="Hand waving hello" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
