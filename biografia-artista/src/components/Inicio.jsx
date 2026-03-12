function Inicio({ onNavegar }) {
  return (
    <section id="inicio" className="hero-section hero-full">
      <div className="container hero-content">
        <div className="row align-items-center">
          {/* Texto a la izquierda */}
          <div className="col-lg-6 text-start hero-left">
            <div className="hero-badges mb-3">
              <span className="hero-badge">Pulitzer</span>
              <span className="hero-badge">Grammy</span>
              <span className="hero-badge">Compton, CA</span>
            </div>
            <h1 className="hero-title">Kendrick Lamar</h1>
            <p className="hero-subtitle">
              Rapero, compositor y una de las voces más influyentes del hip-hop.
            </p>

            <p className="hero-lead">
              Kendrick Lamar Duckworth nació en Compton, California, y se convirtió en una de las figuras
              más respetadas del hip-hop moderno. Sus letras hablan de desigualdad, fe, familia, violencia
              y superación personal.
            </p>

            <p className="hero-lead">
              A través de álbumes como <strong>“good kid, m.A.A.d city”</strong>,{" "}
              <strong>“To Pimp a Butterfly”</strong> y <strong>“DAMN.”</strong>, combinó narrativa,
              crítica social y experimentación musical, ganando múltiples premios Grammy y el Premio Pulitzer.
            </p>

            <p className="hero-lead">
              En esta página podrás conocer su historia, revisar su línea de tiempo, explorar sus logros y ver
              algunas de sus imágenes más icónicas. Usa el menú para navegar por cada sección.
            </p>

            <div className="hero-actions mt-4">
              <button type="button" className="btn btn-cta" onClick={() => onNavegar?.('biografia')}>
                Ver biografía
              </button>
              <button type="button" className="btn btn-cta-outline" onClick={() => onNavegar?.('timeline')}>
                Ver línea de tiempo
              </button>
            </div>


          </div>

          <div className="col-lg-6 mt-4 mt-lg-0">
            <div className="hero-image-card">
              <img
                src="https://cdn.warp.la/wp-content/uploads/2025/02/20250210_140812.jpg"
                alt="Kendrick Lamar"
                className="img-fluid"
                loading="lazy"
              />
              <div className="hero-image-overlay" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Inicio;