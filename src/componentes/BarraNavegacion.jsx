import { NavLink } from "react-router-dom"

function BarraNavegacion() {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div>
          <p className="topbar__eyebrow">Proyecto React</p>
          <h1 className="topbar__title">GretitaMiLove</h1>
        </div>

        <nav className="topbar__nav">
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? "nav-link nav-link--active" : "nav-link"}
          >
            Inicio
          </NavLink>
          <NavLink
            to="/sobre-mi"
            className={({ isActive }) => isActive ? "nav-link nav-link--active" : "nav-link"}
          >
            Sobre el proyecto
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default BarraNavegacion
