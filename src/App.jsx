import Hero from './components/Hero/Hero'
import BodyHeader from './components/BodyHeader/BodyHeader'
import FeatureCard from './components/FeatureCard/FeatureCard'

import './App.css'

function App() {
  return (
    <div className="koffi-page">
      {/* HERO SECTION */}
      <Hero />

      {/* BODY SECTION */}
      <section className="body-container">
        {/* Guidelines */}
        <div className="body-guide-left"></div>
        <div className="body-guide-right"></div>

        {/* HEADER */}
        <BodyHeader />


        <FeatureCard />
      </section>
    </div>
  )
}

export default App
