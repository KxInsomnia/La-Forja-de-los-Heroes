import { Link, NavLink } from 'react-router-dom'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return `navbar__link${isActive ? ' navbar__link--active' : ''}`
}

function Bunting() {
  return (
    <svg
      className="navbar__bunting"
      width="100%"
      height="16"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="navbar-bunting"
          width="72"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 1.5h72"
            stroke="#ffcf5c"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path d="M8 1.5 20 1.5 14 13Z" fill="#ff3d6e" />
          <path d="M26 1.5 38 1.5 32 13Z" fill="#ffcf5c" />
          <path d="M44 1.5 56 1.5 50 13Z" fill="#35e0c8" />
          <path d="M62 1.5 74 1.5 68 13Z" fill="#a855f7" />
        </pattern>
      </defs>
      <rect width="100%" height="16" fill="url(#navbar-bunting)" />
    </svg>
  )
}

export function Navbar() {
  return (
    <header className="navbar">
      <Link className="navbar__brand" to="/">
        <img
          className="navbar__brand-icon"
          src={`${import.meta.env.BASE_URL}onlyclowns.webp`}
          alt=""
          width={34}
          height={34}
        />
        <span className="navbar__brand-text">OnlyClowns</span>
      </Link>
      <nav className="navbar__nav" aria-label="Navegación principal">
        <NavLink className={navLinkClass} to="/general">
          General
        </NavLink>
        <NavLink className={navLinkClass} to="/pve">
          Guías PvE
        </NavLink>
      </nav>
      <Bunting />
    </header>
  )
}
