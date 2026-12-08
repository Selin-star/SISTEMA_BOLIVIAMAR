const diagrams = new Map()
let printResolver = null

const allReady = () => [...diagrams.values()].every((diagram) => diagram.ready)

export function registerDiagram(id) {
  diagrams.set(id, { ready: false })
  return () => diagrams.delete(id)
}

export function markDiagramReady(id) {
  const diagram = diagrams.get(id)
  if (!diagram) return

  diagram.ready = true
  if (printResolver && allReady()) {
    printResolver()
    printResolver = null
  }
}

export function prepareDiagramsForPrint() {
  window.dispatchEvent(new Event('boliviamar:render-diagrams'))

  if (allReady()) return Promise.resolve()

  return new Promise((resolve) => {
    printResolver = resolve

    // Nunca bloquear la impresión si un diagrama tarda demasiado.
    window.setTimeout(() => {
      if (printResolver === resolve) {
        printResolver = null
        resolve()
      }
    }, 5000)
  })
}
