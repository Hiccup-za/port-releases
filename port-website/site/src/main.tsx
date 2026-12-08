import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './styles.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The build prerenders the page into #root (scripts/prerender.mjs), so there React hydrates it.
// `vite dev` serves index.html as is, with only the <!--app--> placeholder, so it renders fresh.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
