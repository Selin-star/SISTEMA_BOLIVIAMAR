export function Section10() {
  return (
    <section id="sec-10" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        10. Justificación del Proyecto
      </h4>
      <div className={'row g-3'}>
        <div className={'col-md-6'}>
          <div className={'p-3 border rounded bg-light h-100'}>
            <h6 className={'fw-bold text-primary mb-1'}>
              <i className={'bi bi-gear-fill me-1'}></i> Justificación Técnica
            </h6>
            <p className={'small text-secondary mb-0'}>
              Implementación de estándares de ingeniería de software: desacoplamiento MVC, consultas
              preparadas contra inyecciones SQL, transacciones ACID con <code>FOR UPDATE</code> para
              concurrencia segura y diseño responsive multiplataforma.
            </p>
          </div>
        </div>
        <div className={'col-md-6'}>
          <div className={'p-3 border rounded bg-light h-100'}>
            <h6 className={'fw-bold text-success mb-1'}>
              <i className={'bi bi-cash-coin me-1'}></i> Justificación Económica
            </h6>
            <p className={'small text-secondary mb-0'}>
              Mitiga pérdidas de capital por mermas, deterioros no detectados o sobre-almacenamiento
              de juguetes de baja rotación, optimizando el capital de trabajo de Boliviamar S.R.L.
            </p>
          </div>
        </div>
        <div className={'col-md-6'}>
          <div className={'p-3 border rounded bg-light h-100'}>
            <h6 className={'fw-bold text-info mb-1'}>
              <i className={'bi bi-clock-history me-1'}></i> Justificación Operativa
            </h6>
            <p className={'small text-secondary mb-0'}>
              Disminuye los tiempos de registro de despachos y transferencias de 25 minutos manuales
              a menos de 45 segundos por transacción electrónica con emisión inmediata de
              comprobantes.
            </p>
          </div>
        </div>
        <div className={'col-md-6'}>
          <div className={'p-3 border rounded bg-light h-100'}>
            <h6 className={'fw-bold text-warning mb-1'}>
              <i className={'bi bi-people-fill me-1'}></i> Justificación Social
            </h6>
            <p className={'small text-secondary mb-0'}>
              Asegura que los centros educativos bolivianos reciban sus materiales didácticos
              puntualmente y en óptimo estado, fomentando el desarrollo pedagógico de niños en edad
              escolar.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export const section10 = {
  id: 'sec-10',
  title: '10. Justificación del Proyecto',
  Component: Section10,
}
