import { NavLink } from 'react-router-dom'

function Header({ navigation, ctaLabel, onPrimaryCta }) {
  return (
    <header className="site-header">
      <div className="container header-row">
        <NavLink to="/" className="brand" aria-label="Ir para inicio">
          Pre-Campanha
        </NavLink>

        <nav className="main-nav" aria-label="Navegacao principal">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button type="button" className="button button-primary" onClick={onPrimaryCta}>
          {ctaLabel}
        </button>
      </div>
    </header>
  )
}

export default Header
