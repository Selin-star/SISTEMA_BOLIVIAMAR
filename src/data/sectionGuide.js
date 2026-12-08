/**
 * Entradas informativas que se muestran al pasar el cursor sobre la navegación.
 * Provienen de assets/js/section-guide.js.
 */
export const appGuideEntries = {
  inicio: {
    emoji: '🏠',
    title: 'Inicio',
    subtitle: 'Presentación del proyecto',
    description:
      'Conoce el sistema web de gestión de inventario de juguetes de BOLIVIAMAR S.R.L. y accede a sus principales funcionalidades.',
    tags: ['Presentación', 'Accesos rápidos', 'Inventario'],
  },
  dashboard: {
    emoji: '📊',
    title: 'Panel administrativo',
    subtitle: 'Resumen del inventario',
    description:
      'Consulta los indicadores generales del inventario, el estado de los productos y los accesos a los módulos de gestión.',
    tags: ['Indicadores', 'Existencias', 'Gestión'],
  },
  productos: {
    emoji: '🧸',
    title: 'Productos',
    subtitle: 'Catálogo de juguetes',
    description:
      'Visualiza los juguetes registrados y consulta sus códigos, categorías, precios referenciales y existencias disponibles.',
    tags: ['Catálogo', 'Precios', 'Stock'],
  },
  categorias: {
    emoji: '🗂️',
    title: 'Categorías',
    subtitle: 'Clasificación de juguetes',
    description:
      'Organiza y consulta las categorías utilizadas para clasificar los productos del inventario.',
    tags: ['Clasificación', 'Categorías', 'Productos'],
  },
  almacenes: {
    emoji: '🏬',
    title: 'Almacenes',
    subtitle: 'Ubicaciones del inventario',
    description:
      'Consulta los almacenes de BOLIVIAMAR y la distribución de los productos por ubicación.',
    tags: ['Ubicaciones', 'Existencias', 'Responsables'],
  },
  proveedores: {
    emoji: '🚚',
    title: 'Proveedores',
    subtitle: 'Abastecimiento de productos',
    description:
      'Consulta los proveedores asociados al inventario y la información utilizada para registrar ingresos de mercadería.',
    tags: ['Proveedores', 'Contactos', 'Abastecimiento'],
  },
  entradas: {
    emoji: '📥',
    title: 'Entradas',
    subtitle: 'Ingresos de mercadería',
    description:
      'Registra el ingreso de juguetes a un almacén y consulta los movimientos que incrementan las existencias.',
    tags: ['Ingresos', 'Cantidades', 'Movimientos'],
  },
  salidas: {
    emoji: '📤',
    title: 'Salidas',
    subtitle: 'Despachos de inventario',
    description:
      'Registra salidas de juguetes y verifica las existencias disponibles antes de descontarlas del almacén.',
    tags: ['Despachos', 'Validación de stock', 'Registro'],
  },
  transferencias: {
    emoji: '🔁',
    title: 'Transferencias',
    subtitle: 'Movimientos entre almacenes',
    description:
      'Consulta y registra traslados de productos desde un almacén de origen hacia otro de destino.',
    tags: ['Origen y destino', 'Traslados', 'Stock'],
  },
  kardex: {
    emoji: '📒',
    title: 'Kardex',
    subtitle: 'Historial de inventario',
    description:
      'Revisa los movimientos cronológicos de entrada y salida para dar seguimiento a las existencias de cada producto.',
    tags: ['Historial', 'Entradas y salidas', 'Saldos'],
  },
  alertas: {
    emoji: '🔔',
    title: 'Alertas',
    subtitle: 'Control de existencias',
    description:
      'Identifica juguetes agotados o con existencias bajas para facilitar la planificación de reposiciones.',
    tags: ['Stock bajo', 'Agotados', 'Reposición'],
  },
  reportes: {
    emoji: '📈',
    title: 'Reportes',
    subtitle: 'Consultas y exportación',
    description:
      'Consulta los reportes disponibles del inventario y las opciones de exportación de información del sistema.',
    tags: ['Consultas', 'Resumen', 'Exportación'],
  },
}

export const reportGuideEntries = [
  {
    emoji: '📖',
    title: 'Introducción',
    subtitle: 'Contexto del proyecto',
    description:
      'Presenta la importancia del control de inventarios y la finalidad del sistema web de BOLIVIAMAR.',
    tags: ['Contexto', 'Inventario'],
  },
  {
    emoji: '🏢',
    title: 'Antecedentes',
    subtitle: 'Historia y situación de la empresa',
    description:
      'Describe los antecedentes de BOLIVIAMAR y la situación que motiva la mejora del control de existencias.',
    tags: ['Empresa', 'Situación actual'],
  },
  {
    emoji: '⚠️',
    title: 'Planteamiento del Problema',
    subtitle: 'Dificultades identificadas',
    description:
      'Explica los problemas de consistencia de existencias, trazabilidad, alertas y elaboración de reportes.',
    tags: ['Problemática', 'Consecuencias'],
  },
  {
    emoji: '🌳',
    title: 'Árbol de Problemas',
    subtitle: 'Causas y efectos',
    description:
      'Visualiza el problema central del inventario y su relación con las causas y consecuencias identificadas.',
    tags: ['Causas', 'Problema central', 'Efectos'],
  },
  {
    emoji: '❓',
    title: 'Formulación del Problema',
    subtitle: 'Pregunta de investigación',
    description:
      'Presenta la pregunta principal que orienta el desarrollo del sistema de inventario.',
    tags: ['Pregunta central', 'Alcance'],
  },
  {
    emoji: '🎯',
    title: 'Propósito del Estudio',
    subtitle: 'Finalidad del sistema',
    description:
      'Explica para qué se propone la herramienta tecnológica y qué necesidades de la empresa busca atender.',
    tags: ['Propósito', 'Mejoras'],
  },
  {
    emoji: '🏁',
    title: 'Objetivo General',
    subtitle: 'Meta principal',
    description:
      'Conoce el objetivo general de desarrollar e implementar un sistema web de gestión de inventario.',
    tags: ['Meta', 'Desarrollo'],
  },
  {
    emoji: '📋',
    title: 'Objetivos Específicos',
    subtitle: 'Actividades y resultados esperados',
    description:
      'Consulta los objetivos relacionados con requisitos, modelos, base de datos, módulos, reportes y seguridad.',
    tags: ['Requisitos', 'Implementación', 'Seguridad'],
  },
  {
    emoji: '🔎',
    title: 'Métodos e Instrumentos',
    subtitle: 'Investigación del proyecto',
    description:
      'Describe el método de investigación y los instrumentos utilizados para analizar los procesos de inventario.',
    tags: ['Métodos', 'Entrevistas', 'Documentos'],
  },
  {
    emoji: '💡',
    title: 'Justificación',
    subtitle: 'Importancia del proyecto',
    description:
      'Expone los beneficios esperados desde las perspectivas técnica, económica, operativa y social.',
    tags: ['Técnica', 'Económica', 'Operativa'],
  },
  {
    emoji: '📐',
    title: 'Alcances y Límites',
    subtitle: 'Qué incluye el sistema',
    description:
      'Distingue las funcionalidades contempladas y los procesos que quedan fuera del alcance del proyecto.',
    tags: ['Alcances', 'Exclusiones'],
  },
  {
    emoji: '🗓️',
    title: 'Planificación y Marco Teórico',
    subtitle: 'Etapas y conceptos',
    description:
      'Consulta las fases de desarrollo y los fundamentos de kardex, transacciones y arquitectura MVC.',
    tags: ['Planificación', 'RUP', 'MVC'],
  },
  {
    emoji: '📝',
    title: 'Requisitos Funcionales y No Funcionales',
    subtitle: 'Necesidades del sistema',
    description:
      'Revisa las funciones del inventario y las condiciones de rendimiento, seguridad y usabilidad.',
    tags: ['Requisitos funcionales', 'Seguridad', 'Usabilidad'],
  },
  {
    emoji: '📏',
    title: 'Reglas de Negocio',
    subtitle: 'Condiciones de operación',
    description:
      'Consulta las reglas de stock, transferencias, trazabilidad e integridad del inventario.',
    tags: ['Validaciones', 'Stock', 'Auditoría'],
  },
  {
    emoji: '🌐',
    title: 'Diagrama de Contexto',
    subtitle: 'Entidades externas',
    description:
      'Visualiza cómo interactúan el administrador, el encargado de almacén, la gerencia y los proveedores con el sistema.',
    tags: ['Actores', 'Flujos de información'],
  },
  {
    emoji: '🔀',
    title: 'Diagrama de Flujo de Datos',
    subtitle: 'Procesos y flujos',
    description:
      'Explora cómo circula la información entre los procesos, entidades y almacenes de datos del inventario.',
    tags: ['DFD', 'Procesos', 'Datos'],
  },
  {
    emoji: '🗃️',
    title: 'Diccionario de Datos y MER',
    subtitle: 'Modelo de información',
    description:
      'Consulta las entidades, sus atributos y las relaciones que estructuran la información del sistema.',
    tags: ['Entidades', 'Relaciones', 'Datos'],
  },
  {
    emoji: '👥',
    title: 'Actores y Casos de Uso',
    subtitle: 'Funciones por usuario',
    description:
      'Identifica los actores del sistema y las operaciones principales que pueden realizar.',
    tags: ['Actores', 'Casos de uso', 'Permisos'],
  },
  {
    emoji: '🧩',
    title: 'Diagrama de Clases UML',
    subtitle: 'Estructura orientada a objetos',
    description: 'Visualiza las clases del dominio, sus atributos, métodos y relaciones.',
    tags: ['Clases', 'Atributos', 'Métodos'],
  },
  {
    emoji: '🔄',
    title: 'Diagrama de Actividades',
    subtitle: 'Flujo de una salida',
    description:
      'Sigue el proceso de despacho de productos, desde la solicitud hasta la validación y confirmación.',
    tags: ['Actividades', 'Validación', 'Despacho'],
  },
  {
    emoji: '⏱️',
    title: 'Diagramas de Secuencia y Estados',
    subtitle: 'Interacciones y estados del stock',
    description:
      'Consulta la secuencia de operaciones para una salida y los estados que puede tener una existencia.',
    tags: ['Secuencia', 'Estados', 'Stock'],
  },
  {
    emoji: '🏗️',
    title: 'Arquitectura de Software e Interfaces',
    subtitle: 'Diseño de la solución',
    description:
      'Conoce las capas de presentación, negocio y datos de la arquitectura MVC propuesta.',
    tags: ['MVC', 'Capas', 'Interfaces'],
  },
]

export const reportIntroGuide = {
  emoji: '📚',
  title: 'Informe académico',
  subtitle: 'Documentación del proyecto',
  description:
    'Consulta las 22 secciones del informe de BOLIVIAMAR, sus requisitos, modelos y diagramas.',
  tags: ['Marco teórico', 'Análisis estructurado', 'Orientado a objetos'],
}
