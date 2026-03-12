function Timeline() {
  const eventos = [
    {
      anio: '2003–2005',
      items: [
        'Durante la secundaria en Compton, adopta el nombre artístico K.Dot.',
        'Comienza a hacer freestyle y batallas de rap en la escuela.',
        'Lanza su primer mixtape Youngest Head Nigga in Charge (Hub City Threat: Minor of the Year).',
      ],
    },
    {
      anio: '2005',
      items: [
        "Firma con el sello Top Dawg Entertainment gracias al productor Anthony 'Top Dawg' Tiffith.",
      ],
    },
    {
      anio: '2007',
      items: [
        'Lanza el mixtape Training Day.',
        'Publica el mixtape colaborativo No Sleep ’Til NYC con Jay Rock.',
      ],
    },
    {
      anio: '2009',
      items: [
        'Lanza el mixtape C4, inspirado en Tha Carter III.',
        'Decide dejar el nombre K.Dot y empezar a usar Kendrick Lamar.',
      ],
    },
    {
      anio: '2010',
      items: [
        'Lanza el mixtape Overly Dedicated, que comienza a llamar la atención en la industria.',
      ],
    },
    {
      anio: '2011',
      items: [
        'Publica su primer álbum Section.80.',
        'Es nombrado el “Nuevo Rey de la Costa Oeste” por artistas como Snoop Dogg y Dr. Dre.',
      ],
    },
    {
      anio: '2012',
      items: [
        'Lanza el álbum Good Kid, M.A.A.D City, su primer gran éxito comercial.',
        'El sencillo “Swimming Pools (Drank)” entra al Top 20 de EE. UU.',
      ],
    },
    {
      anio: '2013',
      items: [
        'Realiza giras internacionales y gana varios premios BET.',
        'Su verso en la canción “Control” genera gran impacto en la industria del hip-hop.',
      ],
    },
    {
      anio: '2015',
      items: [
        'Publica el álbum To Pimp a Butterfly, uno de los discos más influyentes del hip-hop moderno.',
      ],
    },
    {
      anio: '2016',
      items: [
        'Lanza el álbum recopilatorio Untitled Unmastered.',
      ],
    },
    {
      anio: '2017',
      items: [
        'Publica el álbum DAMN., que incluye el éxito “HUMBLE.”.',
      ],
    },
    {
      anio: '2018',
      items: [
        'DAMN. gana el Premio Pulitzer de Música, un logro histórico para el hip-hop.',
        'Produce la banda sonora Black Panther: The Album.',
      ],
    },
    {
      anio: '2020',
      items: [
        'Crea la empresa creativa pgLang junto a Dave Free.',
      ],
    },
    {
      anio: '2022',
      items: [
        'Lanza el álbum Mr. Morale & The Big Steppers.',
        'Participa en el show de medio tiempo del Super Bowl LVI.',
      ],
    },
    {
      anio: '2024',
      items: [
        'Su rivalidad musical con Drake vuelve a intensificarse con varias canciones.',
      ],
    },
    {
      anio: '2025',
      items: [
        'Encabeza el Super Bowl LIX, con más de 133 millones de espectadores, convirtiéndose en el show más visto de la historia del evento.',
      ],
    },
    {
      anio: '2025–2026',
      items: [
        'Realiza el Grand National Tour con SZA.',
        'Continúa lanzando música y colaboraciones.',
      ],
    },
  ];

  return (
    <section id="timeline" className="container mt-5 page-section fondo-inicio">
      <h2 className="section-title text-center mb-4">Línea de Tiempo - Kendrick Lamar</h2>

      <div className="timeline-vertical section-items">
        {eventos.map((evento, index) => (
          <div key={evento.anio} className="timeline-event">
            <div className="timeline-marker" aria-hidden="true">
              <span className="timeline-step">{String(index + 1).padStart(2, '0')}</span>
              <span className="timeline-dot"></span>
            </div>

            <div className="card card-hover shadow timeline-card">
              <div className="card-body">
                <div className="timeline-header">
                  <h5 className="timeline-year mb-0">{evento.anio}</h5>
                  <span className="timeline-next">
                    {index < eventos.length - 1 ? `Sigue: ${eventos[index + 1].anio}` : 'Fin'}
                  </span>
                </div>

                <ul className="card-text list-unstyled mb-0 mt-3 timeline-items">
                  {evento.items.map((texto, idx) => (
                    <li key={`${evento.anio}-${idx}`} className="timeline-item">
                      {texto}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;