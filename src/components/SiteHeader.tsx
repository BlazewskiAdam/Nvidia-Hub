import './SiteHeader.css'

const REPOSITORY_URL = 'https://github.com/BlazewskiAdam/webdevkredek'

export function SiteHeader() {
  return (
    <header className="site-header">
      <a
        className="site-header__brand"
        href={import.meta.env.BASE_URL}
        translate="no"
      >
        GPU Hub
      </a>
      <a className="site-header__link" href={REPOSITORY_URL}>
        Source on GitHub
      </a>
    </header>
  )
}
