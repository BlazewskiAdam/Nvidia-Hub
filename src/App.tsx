import { GraphicsCard } from './components/GraphicsCard.tsx'
import { SiteHeader } from './components/SiteHeader.tsx'
import './App.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to Content
      </a>
      <SiteHeader />
      <main id="main" className="intro" tabIndex={-1}>
        <div className="intro__text">
          <h1>Compare graphics cards by their specs</h1>
          <p>
            GPU Hub is being rebuilt as a catalog of specifications taken from
            the manufacturers’ own pages.
          </p>
        </div>
        <GraphicsCard className="intro__card" />
      </main>
    </>
  )
}
