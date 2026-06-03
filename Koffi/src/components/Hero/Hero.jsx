import Navbar from '../Navbar/Navbar'
import heroImage from '../../images/hero-imag.png'
import bgTexture from '../../images/background-image.png'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero-card">

      <div className="hero-texture" style={{ backgroundImage: `url(${bgTexture})` }}></div>


      <Navbar />


      <div className="hero-body">
        <div className="hero-left">
          <div className="hero-text-block">
            <h1 className="hero-title">
              Love for Koffi,<br />
              fear of <span className="hero-highlight">small</span> places.
            </h1>
            <p className="hero-desc">
              Great Koffi deserves room to breathe, and so do you. Discover blends crafted for comfort, calm, and a little escape in every sip.
            </p>
          </div>
          <div className="hero-buttons">
            <button type="button" className="btn-primary">Shop our KOFFI</button>
            <button type="button" className="btn-secondary">Make Your Mug Happy</button>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-img-wrapper">
            <img src={heroImage} className="  hero-img" alt="Koffi" />
          </div>
        </div>
      </div>
    </section>
  )
}
