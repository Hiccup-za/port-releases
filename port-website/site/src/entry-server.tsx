import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'

/** The page as static HTML, written into dist/index.html at build time so it shows before any
 * JavaScript runs and search engines see the copy. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
