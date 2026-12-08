export function Section01() {
  return (
    <section id="sec-1" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        1. Introducción
      </h4>
      <p className={'text-secondary'}>
        En el contexto del comercio y la distribución moderna de artículos didácticos, la gestión
        rigurosa del inventario constituye la columna vertebral de la eficiencia operativa y la
        satisfacción del cliente. La empresa <strong>Boliviamar S.R.L.</strong>, entidad boliviana
        con sólida presencia en el suministro de juguetes formativos, puzzles de madera, ábacos y
        materiales sensoriales, experimenta una creciente complejidad en la administración de sus
        existencias debido a la diversificación de su catálogo y a la operación concurrente en
        múltiples almacenes situados en las ciudades de El Alto, La Paz y Cochabamba.
      </p>
      <p className={'text-secondary'}>
        El presente proyecto de grado académico para la materia{' '}
        <em>Análisis y Diseño de Sistemas</em> desarrolla e implementa un sistema informático
        transaccional web que solventa integralmente la dispersión de información, automatiza el
        cálculo de existencias físicas y valoradas, garantiza la consistencia del kardex mediante
        transacciones atómicas (ACID) y proporciona a la gerencia indicadores fiables para la toma
        de decisiones estratégicas.
      </p>
    </section>
  )
}

export const section01 = {
  id: 'sec-1',
  title: '1. Introducción',
  Component: Section01,
}
