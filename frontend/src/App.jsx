import About from './components/About'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Experience from './components/Experience'
import ForestBackground from './components/ForestBackground'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import SnowLoader from './components/SnowLoader'
import SnowMistOverlay from './components/SnowMistOverlay'
import SunSlider from './components/SunSlider'
import { AmbienceProvider } from './context/AmbienceContext'
import { LanguageProvider } from './context/LanguageContext'
import { useLanguage } from './context/useLanguage'
import { jumpToSection } from './utils/smoothJump'
import './App.css'

function PortfolioLayout() {
  const { t } = useLanguage()

  return (
    <>
      <a className="skip-link" href="#about" onClick={(e) => jumpToSection('about', e)}>
        {t.ui.skipToContent}
      </a>
      <ForestBackground />
      <SnowLoader />
      <SnowMistOverlay />
      <SunSlider />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Contact />
      </main>
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AmbienceProvider>
        <PortfolioLayout />
      </AmbienceProvider>
    </LanguageProvider>
  )
}

export default App
