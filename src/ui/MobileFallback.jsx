const cards = [
  ['about', 'Cybersecurity-focused builder exploring offensive and defensive security with immersive UX.'],
  ['projects', 'Our Guardian, Blood Bank Matching, Proof of Brainstorm, SIEM Lite.'],
  ['skills', 'PenTest, OWASP, SIEM, threat hunting, API and mobile security.'],
  ['experience', 'Cybersecurity internship delivering SIEM Lite and practical monitoring workflows.'],
  ['certifications', 'CSEDP, Stellar Cyber Associate, SOC Analyst Associate, Admin Associate.'],
  ['contact', 'you@cybermail.dev · LinkedIn · GitHub · Resume download.']
]

const MobileFallback = () => (
  <main className="h-screen overflow-auto bg-bg p-4 text-white">
    <h1 className="glitch mb-4 font-orbitron text-2xl text-neonBlue">CYBER APARTMENT // MOBILE MODE</h1>
    <div className="space-y-3">
      {cards.map(([title, content]) => (
        <section key={title} className="glass rounded-xl p-4">
          <h2 className="font-orbitron uppercase text-cyberPink">{title}</h2>
          <p className="text-sm text-neonBlue">{content}</p>
        </section>
      ))}
    </div>
  </main>
)

export default MobileFallback
