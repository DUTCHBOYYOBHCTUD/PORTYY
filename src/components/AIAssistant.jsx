import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const messages = ['Welcome to the system.', 'Explore modules to learn more.', 'Access granted.']

const AIAssistant = () => {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIdx((v) => (v + 1) % messages.length), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="absolute bottom-6 left-6 z-30 max-w-sm">
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="glass rounded-xl p-3 text-sm text-matrixGreen shadow-neon"
        >
          <p className="font-mono">AI_ASSISTANT // {messages[idx]}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default AIAssistant
