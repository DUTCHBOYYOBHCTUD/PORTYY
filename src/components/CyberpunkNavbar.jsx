const sections = ['about', 'projects', 'skills', 'experience', 'certifications', 'contact']

const CyberpunkNavbar = ({ onJump }) => (
  <nav className="absolute right-4 top-4 z-40 rounded-lg border border-neonBlue/40 bg-bg/50 p-3 font-orbitron text-xs uppercase text-neonBlue backdrop-blur-sm">
    <ul className="space-y-2">
      {sections.map((item) => (
        <li key={item}>
          <button
            onClick={() => onJump(item)}
            className="rounded px-2 py-1 transition hover:bg-neonBlue/15 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyberPink"
          >
            {item}
          </button>
        </li>
      ))}
    </ul>
  </nav>
)

export default CyberpunkNavbar
