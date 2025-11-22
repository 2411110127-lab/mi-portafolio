import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav>
      <div className="logo">EMG</div>
      <div className={`menu-btn ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <ul className={menuOpen ? 'active' : ''}>
        <li><a href="#inicio" onClick={closeMenu}>Inicio</a></li>
        <li><a href="#sobre-mi" onClick={closeMenu}>Sobre mí</a></li>
        <li><a href="#habilidades" onClick={closeMenu}>Habilidades</a></li>
        <li><a href="#proyectos" onClick={closeMenu}>Proyectos</a></li>
        <li><a href="#contacto" onClick={closeMenu}>Contacto</a></li>
      </ul>
    </nav>
  )
}

export default Navbar