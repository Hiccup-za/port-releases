import { Groups } from './components/Groups'
import { Hero } from './components/Hero'
import { Install } from './components/Install'
import { MenuBar } from './components/MenuBar'
import { useScrolled, useTheme } from './hooks'

export function App() {
  const scrolled = useScrolled()
  const [theme, setTheme] = useTheme()

  return (
    <div className="pt">
      <MenuBar scrolled={scrolled} theme={theme} onTheme={setTheme} />
      <Hero scrolled={scrolled} />
      <Groups />
      <Install />
    </div>
  )
}
