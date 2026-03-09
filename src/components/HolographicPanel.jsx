import { motion, AnimatePresence } from 'framer-motion'
import TerminalInterface from './TerminalInterface'

const education = [
  { degree: 'B.Tech Cyber Security', university: 'Future Tech University', focus: 'Defensive Security, AI', subjects: 'Cryptography, DFIR, Secure SDLC' }
]

const certs = ['CSEDP – Certified Social Engineering Defense Practitioner', 'Stellar Cyber Associate', 'SOC Analyst Associate', 'Admin Associate']
const skills = ['penetration testing', 'web security testing', 'API security', 'mobile application security', 'SIEM', 'threat hunting', 'OWASP testing', 'bug bounty']

const HolographicPanel = ({ section, onClose }) => (
  <AnimatePresence>
    {section && (
      <motion.aside
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="glass absolute right-4 top-4 z-50 h-[calc(100%-2rem)] w-[min(560px,92vw)] overflow-auto rounded-2xl p-5 shadow-pink"
      >
        <button onClick={onClose} className="mb-4 rounded border border-cyberPink/50 px-2 py-1 text-cyberPink">CLOSE</button>
        {section === 'projects' && <TerminalInterface />}
        {section === 'education' && (
          <div>
            <h2 className="font-orbitron text-neonBlue">Education Module</h2>
            {education.map((item) => (
              <article key={item.degree} className="mt-3 rounded border border-neonBlue/30 p-3">
                <h3 className="font-semibold text-cyberPink">{item.degree}</h3>
                <p>{item.university}</p>
                <p>Focus: {item.focus}</p>
                <p>Key Subjects: {item.subjects}</p>
              </article>
            ))}
          </div>
        )}
        {section === 'certifications' && (
          <div>
            <h2 className="font-orbitron text-neonBlue">Certification Wall</h2>
            <div className="mt-3 grid gap-2">
              {certs.map((cert) => <div key={cert} className="rounded border border-matrixGreen/40 p-2 text-matrixGreen">{cert}</div>)}
            </div>
          </div>
        )}
        {section === 'skills' && (
          <div>
            <h2 className="font-orbitron text-neonBlue">Cyber Gear / Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => <span key={skill} className="animate-pulse rounded-full border border-neonPurple px-3 py-1 text-neonPurple">{skill}</span>)}
            </div>
          </div>
        )}
        {section === 'vision' && (
          <div>
            <h2 className="font-orbitron text-neonBlue">Window: Career Vision</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-neonBlue">
              <li>cybersecurity research</li>
              <li>advanced threat detection</li>
              <li>building defensive AI systems</li>
              <li>working in global security research teams</li>
            </ul>
          </div>
        )}
        {section === 'contact' && (
          <div>
            <h2 className="font-orbitron text-neonBlue">Comm Device</h2>
            <ul className="mt-3 space-y-1 font-mono">
              <li>Email: you@cybermail.dev</li>
              <li>LinkedIn: linkedin.com/in/yourprofile</li>
              <li>GitHub: github.com/yourhandle</li>
              <li>Resume: Download CV.pdf</li>
            </ul>
          </div>
        )}
      </motion.aside>
    )}
  </AnimatePresence>
)

export default HolographicPanel
