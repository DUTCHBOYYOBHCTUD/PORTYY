import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import ApartmentScene from './scenes/ApartmentScene'
import LoadingSequence from './ui/LoadingSequence'
import HolographicPanel from './components/HolographicPanel'
import CyberpunkNavbar from './components/CyberpunkNavbar'
import AIAssistant from './components/AIAssistant'
import MobileFallback from './ui/MobileFallback'
import { useMobile } from './hooks/useMobile'

const App = () => {
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState(null)
  const isMobile = useMobile()

  const navMap = useMemo(
    () => ({
      about: 'education',
      projects: 'projects',
      skills: 'skills',
      experience: 'vision',
      certifications: 'certifications',
      contact: 'contact'
    }),
    []
  )

  const handleSelect = (section) => {
    gsap.fromTo('body', { filter: 'brightness(1.2)' }, { filter: 'brightness(1)', duration: 0.35 })
    setActiveSection(section)
  }

  if (isMobile) {
    return <MobileFallback />
  }

  return (
    <div className="relative h-screen w-screen">
      <AnimatePresence>{loading && <LoadingSequence onDone={() => setLoading(false)} />}</AnimatePresence>
      {!loading && (
        <>
          <ApartmentScene onSelect={handleSelect} />
          <div className="scanline absolute inset-0 z-20" />
          <CyberpunkNavbar onJump={(item) => handleSelect(navMap[item])} />
          <AIAssistant />
          <HolographicPanel section={activeSection} onClose={() => setActiveSection(null)} />
        </>
      )}
    </div>
  )
}

export default App
