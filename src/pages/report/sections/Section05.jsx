export function Section05() {
  return (
    <section id="sec-5" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        5. Formulación del Problema
      </h4>
      <div className={'p-3 bg-light rounded border-start border-4 border-warning'}>
        <p className={'mb-0 fw-semibold text-dark fst-italic'}>
          "¿De qué manera el desarrollo e implementación de un sistema web transaccional con
          arquitectura MVC y acceso a datos PDO MySQL optimizará el control, trazabilidad,
          transferencias y valoración del inventario de juguetes didácticos en la empresa Boliviamar
          S.R.L.?"
        </p>
      </div>
    </section>
  )
}

export const section05 = {
  id: 'sec-5',
  title: '5. Formulación del Problema',
  Component: Section05,
}
