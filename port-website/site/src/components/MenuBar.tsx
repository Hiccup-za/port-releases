import type { Theme } from '../hooks'
import { Anchor, Display, Moon, Sun } from './Icons'

const themes: { value: Theme; label: string; title: string; Icon: () => React.JSX.Element }[] = [
  { value: 'light', label: 'Light theme', title: 'Light', Icon: Sun },
  { value: 'system', label: 'Match system theme', title: 'System', Icon: Display },
  { value: 'dark', label: 'Dark theme', title: 'Dark', Icon: Moon },
]

/** The site's nav, drawn as a macOS menu bar. Port's own item sits at the right, pressed while its
 * popover is open. */
export function MenuBar({ scrolled, theme, onTheme }: { scrolled: boolean; theme: Theme; onTheme: (theme: Theme) => void }) {
  return (
    <header className={scrolled ? 'mbar stuck' : 'mbar'}>
      <nav aria-label="Main" className="mbar-nav">
        <a href="#top" className="mbar-logo">
          <Anchor size={15} />
          Port
        </a>
        <div role="group" aria-label="Theme" className="theme-switch">
          {themes.map(({ value, label, title, Icon }) => (
            <button
              key={value}
              type="button"
              className={theme === value ? 'tbtn on' : 'tbtn'}
              aria-pressed={theme === value}
              aria-label={label}
              title={title}
              onClick={() => onTheme(value)}
            >
              <Icon />
            </button>
          ))}
        </div>
        <span aria-hidden="true" className={scrolled ? 'pitem' : 'pitem on'}>
          <Anchor size={15} />3
        </span>
      </nav>
    </header>
  )
}
