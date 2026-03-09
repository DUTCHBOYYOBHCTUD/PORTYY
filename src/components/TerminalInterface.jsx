const projects = [
  {
    name: 'Our Guardian',
    description: 'Safety application using sensors and alert systems.',
    stack: 'React Native, IoT, Firebase'
  },
  {
    name: 'Blood Bank Matching System',
    description: 'Neural network based donor recipient matching system with 80% accuracy.',
    stack: 'Python, TensorFlow, FastAPI'
  },
  {
    name: 'Proof of Brainstorm',
    description: 'Decentralized AI knowledge mining platform using blockchain tokens.',
    stack: 'Solidity, Node.js, IPFS'
  },
  {
    name: 'SIEM Lite',
    description: 'Security monitoring platform built during cybersecurity internship.',
    stack: 'ELK, Sigma Rules, React'
  }
]

const TerminalInterface = () => (
  <div className="font-mono text-sm text-matrixGreen">
    <p>&gt; show projects</p>
    <div className="mt-3 space-y-3">
      {projects.map((project) => (
        <article key={project.name} className="rounded border border-neonBlue/35 p-3">
          <h3 className="font-orbitron text-cyberPink">{project.name}</h3>
          <p>{project.description}</p>
          <p className="text-neonBlue">Stack: {project.stack}</p>
          <div className="mt-2 flex gap-3 text-xs">
            <a href="#" className="text-neonBlue underline">GitHub</a>
            <a href="#" className="text-neonPurple underline">Demo</a>
          </div>
        </article>
      ))}
    </div>
  </div>
)

export default TerminalInterface
