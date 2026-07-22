import { useState, type KeyboardEvent } from 'react'
import frame4 from './imports/04-match-found.png'
import frame5 from './imports/05-nav-docked-hero.png'
import logo from './imports/logo.svg'

export default function App() {
  const [run, setRun] = useState(0)

  const replay = () => setRun((current) => current + 1)

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.code === 'Space') {
      event.preventDefault()
      replay()
    }
  }

  return (
    <main
      className="prototype"
      aria-label="Frame 4 to Frame 5 motion prototype"
      onClick={replay}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <div className="scene" key={run}>
        <div className="warm-field" aria-hidden="true" />

        <img
          className="reference-frame frame-five"
          src={frame5}
          alt=""
          aria-hidden="true"
          draggable={false}
        />

        <img
          className="reference-frame frame-four"
          src={frame4}
          alt=""
          aria-hidden="true"
          draggable={false}
        />

        <div className="persistent-shell" aria-hidden="true">
          <div className="shell-gloss" />

          <div className="search-state">
            <span className="search-icon" />
            <span className="search-copy">
              Skilled trades recruiters — Ontario
            </span>
            <span className="match-check">✓</span>
          </div>

          <div className="navigation-state">
            <div className="brand-lockup">
              <img src={logo} alt="" draggable={false} />
              <span>Staffing Solutions by Sarah</span>
            </div>

            <nav aria-label="Preview navigation">
              <span>Employers</span>
              <span>Candidates</span>
              <span>About</span>
            </nav>
          </div>
        </div>
      </div>
    </main>
  )
}
