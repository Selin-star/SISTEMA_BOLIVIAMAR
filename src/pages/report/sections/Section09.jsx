export function Section09() {
  return (
    <section id="sec-9" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        9. Método, Medios e Instrumentos de Investigación
      </h4>
      <p className={'text-secondary'}>
        Para la consecución de la investigación se utilizó el{' '}
        <strong>método deductivo-inductivo</strong>, partiendo del estudio general de las mejores
        prácticas de administración de inventarios (SCM) y deduciendo los requerimientos concretos
        aplicables a la empresa de juguetes didácticos.
      </p>
      <ul className={'text-secondary'}>
        <li>
          <strong>Medios de investigación:</strong> Revisión documental de normas tributarias y
          comerciales bolivianas, análisis de guías de despacho, notas de remisión y comprobantes de
          compra de Boliviamar.
        </li>
        <li>
          <strong>Instrumentos:</strong> Guías de entrevista estructurada dirigidas a los encargados
          de almacén y cuestionarios sobre flujos de pedidos institucionales.
        </li>
      </ul>
    </section>
  )
}

export const section09 = {
  id: 'sec-9',
  title: '9. Método, Medios e Instrumentos de Investigación',
  Component: Section09,
}
