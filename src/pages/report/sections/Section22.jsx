export function Section22() {
  return (
    <section id="sec-22" className={''}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        22. Arquitectura de Software Propuesta y Prototipos de Interfaces
      </h4>
      <p className={'text-secondary'}>
        La arquitectura del sistema sigue el estándar de tres capas desacopladas mediante el patrón{' '}
        <strong>Modelo-Vista-Controlador (MVC)</strong>:
      </p>
      <div className={'row g-3 mb-4'}>
        <div className={'col-md-4'}>
          <div className={'p-3 border rounded bg-light h-100'}>
            <h6 className={'fw-bold text-primary mb-1'}>1. Capa de Presentación (Vistas)</h6>
            <p className={'small text-secondary mb-0'}>
              Vistas modulares en HTML5/PHP con estilos Bootstrap 5, paleta corporativa y dinamismo
              JavaScript. Consume las respuestas del servidor y envía datos sanitizados.
            </p>
          </div>
        </div>
        <div className={'col-md-4'}>
          <div className={'p-3 border rounded bg-light h-100'}>
            <h6 className={'fw-bold text-primary mb-1'}>
              2. Capa de Negocio (Controladores &amp; Servicios)
            </h6>
            <p className={'small text-secondary mb-0'}>
              Controladores HTTP que coordinan el enrutamiento, validación CSRF, autenticación de
              roles y delegan la lógica crítica a <code>InventoryService</code>.
            </p>
          </div>
        </div>
        <div className={'col-md-4'}>
          <div className={'p-3 border rounded bg-light h-100'}>
            <h6 className={'fw-bold text-primary mb-1'}>
              3. Capa de Datos (Modelos &amp; PDO MySQL)
            </h6>
            <p className={'small text-secondary mb-0'}>
              Modelos PDO con consultas preparadas y motor transaccional InnoDB que garantiza
              consistencia estricta y bloqueo de registros concurrentes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export const section22 = {
  id: 'sec-22',
  title: '22. Arquitectura de Software Propuesta y Prototipos de Interfaces',
  Component: Section22,
}
