export function Section02() {
  return (
    <section id="sec-2" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        2. Antecedentes de Boliviamar S.R.L.
      </h4>
      <p className={'text-secondary'}>
        Boliviamar S.R.L. fue constituida con la misión de impulsar la educación inicial y primaria
        en el Estado Plurinacional de Bolivia a través de la provisión de materiales didácticos de
        alta calidad pedagógica. Su actividad comprende tanto la importación de juguetes
        certificados no tóxicos como la producción artesanal en maderas nobles bolivianas (mara,
        cedro y eucalipto tratado).
      </p>
      <p className={'text-secondary'}>
        Históricamente, el control de ingresos y egresos de mercadería se realizaba a través de
        cuadernos de kardex manuales y plantillas electrónicas desvinculadas entre sí. A medida que
        el volumen de distribución a colegios, programas gubernamentales de educación inicial y
        ferias didácticas se multiplicó, dicho esquema tradicional evidenció su vulnerabilidad,
        ocasionando desfases entre el stock físico y el teórico, pérdidas por extravío y
        desabastecimiento involuntario de artículos de alta demanda.
      </p>
    </section>
  )
}

export const section02 = {
  id: 'sec-2',
  title: '2. Antecedentes de Boliviamar S.R.L.',
  Component: Section02,
}
