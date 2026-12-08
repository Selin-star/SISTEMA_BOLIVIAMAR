export function Section07() {
  return (
    <section id="sec-7" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        7. Objetivo General
      </h4>
      <div className={'p-3 bg-light rounded border-start border-4 border-success'}>
        <p className={'mb-0 fw-bold text-dark'}>
          Desarrollar e implementar un sistema web de gestión de inventario de juguetes para la
          empresa Boliviamar S.R.L., aplicando metodologías de análisis estructurado y orientado a
          objetos, arquitectura MVC, base de datos relacional MySQL normalizada y transacciones
          seguras con PDO, para asegurar el control fiable de existencias, transferencias y reportes
          analíticos.
        </p>
      </div>
    </section>
  )
}

export const section07 = {
  id: 'sec-7',
  title: '7. Objetivo General',
  Component: Section07,
}
