function Navbar({ seccionActiva, onNavegar }) {
  const cerrarMenu = () => {
    const menu = document.getElementById('menu');
    if (menu && menu.classList.contains('show')) {
      const Collapse = window.bootstrap?.Collapse?.getInstance(menu);
      if (Collapse) Collapse.hide();
    }
  };

  const handleClick = (id) => {
    onNavegar(id);
    cerrarMenu();
  };

  const avatarSrc = '/avatar.jpg';
  const avatarFallback = 'https://upload.wikimedia.org/wikipedia/commons/5/51/Kendrick_Lamar_2018_Pulitzer_Prize.jpg';

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
      <div className="container">
        <button
          type="button"
          className="navbar-brand navbar-brand-btn"
          onClick={() => handleClick('inicio')}
        >
          <span className="navbar-brand-wrap">
            <img
              src={avatarSrc}
              alt=""
              className="navbar-avatar"
              onError={(e) => { e.target.onerror = null; e.target.src = avatarFallback; }}
            />
            Kendrick Lamar
          </span>
        </button>

        <button
          className="navbar-toggler navbar-toggler-vivid"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto navbar-menu-list">
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link nav-link-btn ${seccionActiva === 'inicio' ? 'active' : ''}`}
                onClick={() => handleClick('inicio')}
              >
                Inicio
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link nav-link-btn ${seccionActiva === 'biografia' ? 'active' : ''}`}
                onClick={() => handleClick('biografia')}
              >
                Biografía
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link nav-link-btn ${seccionActiva === 'timeline' ? 'active' : ''}`}
                onClick={() => handleClick('timeline')}
              >
                Línea de Tiempo
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link nav-link-btn ${seccionActiva === 'logros' ? 'active' : ''}`}
                onClick={() => handleClick('logros')}
              >
                Logros
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link nav-link-btn ${seccionActiva === 'galeria' ? 'active' : ''}`}
                onClick={() => handleClick('galeria')}
              >
                Galería
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link nav-link-btn ${seccionActiva === 'contacto' ? 'active' : ''}`}
                onClick={() => handleClick('contacto')}
              >
                Contacto
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;