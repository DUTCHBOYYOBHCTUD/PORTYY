import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const lines = [
  'INITIALIZING SYSTEM...',
  'CONNECTING TO NEURAL NETWORK...',
  'ACCESSING PORTFOLIO NODE...',
  'ACCESS GRANTED'
]

const LoadingSequence = ({ onDone }) => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index >= lines.length) {
      const timeout = setTimeout(onDone, 650)
      return () => clearTimeout(timeout)
    }
    const timeout = setTimeout(() => setIndex((i) => i + 1), 700)
    return () => clearTimeout(timeout)
  }, [index, onDone])

  return (
    <motion.div
      className="absolute inset-0 z-50 flex items-center justify-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="glass w-[90%] max-w-xl rounded-xl p-8 font-mono text-neonBlue shadow-neon">
        {lines.map((line, i) => (
          <p key={line} className={`py-1 text-lg ${i === index - 1 ? 'glitch text-cyberPink' : ''}`}>
            {i < index ? line : ''}
          </p>
        ))}
      </div>
    </motion.div>
  )
}

export default LoadingSequence
