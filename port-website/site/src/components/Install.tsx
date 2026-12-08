import { links, version } from '../content'
import { Anchor } from './Icons'
import { RiseWaves } from './Waves'

/** Install and the footer, in the sea rising out of the page. */
export function Install() {
  return (
    <section id="install" className="install">
      <RiseWaves />
      <div className="container install-inner">
        <div className="install-copy">
          <h2 className="h2">Install with Homebrew</h2>
          <p className="install-lead">
            Or download the app from the latest release. It's signed and notarized, and runs on macOS 14 or later, on Apple silicon or Intel.
          </p>
          <a className="cta install-cta" href={links.latest}>
            Download for Mac
          </a>
        </div>
        <div className="terminal">
          <div className="terminal-bar">Terminal</div>
          <div className="terminal-body">
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span>brew install --cask hiccup-za/tap/port</span>
            </div>
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span>
                {'brew upgrade --cask port  '}
                <span className="comment"># to update</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-brand">
            <Anchor size={17} />
            Port
            <span className="footer-version">{version}</span>
          </span>
          <div className="footer-links">
            <a className="mb" href={links.releases}>Releases</a>
            <a className="mb" href={links.repo}>GitHub</a>
            <a className="mb" href={links.x}>Made by @chriszeuch</a>
          </div>
        </div>
      </footer>
    </section>
  )
}
