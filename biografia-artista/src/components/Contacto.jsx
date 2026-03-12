function Contacto() {

    return (
  
  <section id="contacto" className="p-5 mt-5 page-section fondo-inicio">
  
  <div className="container">
  
  <h2 className="section-title text-center mb-4">Contacto</h2>

  <form className="mx-auto contact-form" style={{ maxWidth: '480px' }}>

  <div className="mb-3">
  <label className="form-label form-label-custom" htmlFor="nombre">Nombre</label>
  <input id="nombre" name="nombre" type="text" className="form-control" placeholder="Tu nombre" />
  </div>

  <div className="mb-3">
  <label className="form-label form-label-custom" htmlFor="correo">Correo</label>
  <input id="correo" name="correo" type="email" className="form-control" placeholder="tu@correo.com" />
  </div>

  <div className="mb-3">
  <label className="form-label form-label-custom" htmlFor="mensaje">Mensaje</label>
  <textarea id="mensaje" name="mensaje" className="form-control" rows="4" placeholder="Escribe tu mensaje..."></textarea>
  </div>

  <button type="button" className="btn btn-cta">
  Enviar mensaje
  </button>

  </form>
  
  </div>
  
  </section>
  
    )
  
  }
  
  export default Contacto