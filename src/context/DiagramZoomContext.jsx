import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const DiagramZoomContext = createContext(null)

export function DiagramZoomProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState('Diagrama')
  const [scale, setScale] = useState(1)
  const contentRef = useRef(null)
  const viewportRef = useRef(null)
  const originalSvg = useRef(null)
  const placeholder = useRef(null)
  const baseWidth = useRef(900)
  const lastFocus = useRef(null)

  useEffect(() => {
    const svg = contentRef.current?.querySelector('svg')
    if (svg) {
      svg.style.width = `${Math.round(baseWidth.current * scale)}px`
      svg.style.height = 'auto'
    }
  }, [scale, isOpen])

  const openDiagram = useCallback((id, label) => {
    const container = document.getElementById(id)
    const svg = container?.querySelector('svg')
    if (!svg) {
      window.alert(
        'El diagrama todavía no se ha cargado. Comprueba tu conexión a internet y espera unos segundos.',
      )
      return
    }

    lastFocus.current = document.activeElement
    const placeholderNode = document.createComment('Mermaid SVG original position')
    svg.replaceWith(placeholderNode)
    placeholder.current = placeholderNode
    originalSvg.current = svg

    const viewBox = svg.viewBox?.baseVal
    baseWidth.current = Math.max(
      250,
      viewBox?.width || parseFloat(svg.getAttribute('width')) || 900,
    )

    contentRef.current.replaceChildren(svg)
    svg.setAttribute('aria-label', label || 'Diagrama ampliado')
    setTitle(label || 'Ampliar diagrama')
    setIsOpen(true)
    setScale(
      Math.min(1, Math.max(0.25, (viewportRef.current.clientWidth - 70) / baseWidth.current)),
    )
    document.body.classList.add('diagram-zoom-open')
    window.setTimeout(() => document.getElementById('diagram-zoom-close')?.focus(), 0)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    document.body.classList.remove('diagram-zoom-open')

    const svg = originalSvg.current
    const placeholderNode = placeholder.current
    if (svg && placeholderNode) {
      svg.style.width = ''
      svg.style.height = ''
      placeholderNode.replaceWith(svg)
    }
    contentRef.current?.replaceChildren()
    originalSvg.current = null
    placeholder.current = null
    lastFocus.current?.focus?.()
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, close])

  useEffect(() => {
    if (!isOpen) return undefined
    const viewport = viewportRef.current
    if (!viewport) return undefined
    const handleWheel = (event) => {
      if (!event.ctrlKey) return
      event.preventDefault()
      const factor = event.deltaY < 0 ? 1.1 : 1 / 1.1
      setScale((current) => Math.max(0.25, Math.min(4, current * factor)))
    }
    viewport.addEventListener('wheel', handleWheel, { passive: false })
    return () => viewport.removeEventListener('wheel', handleWheel)
  }, [isOpen])

  useEffect(
    () => () => {
      document.body.classList.remove('diagram-zoom-open')
      const svg = originalSvg.current
      const placeholderNode = placeholder.current
      if (svg && placeholderNode) {
        svg.style.width = ''
        svg.style.height = ''
        placeholderNode.replaceWith(svg)
      }
    },
    [],
  )

  return (
    <DiagramZoomContext.Provider value={{ openDiagram }}>
      {children}

      <div
        id="diagram-zoom-modal"
        className="diagram-zoom-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagram-zoom-title"
        hidden={!isOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <div className="diagram-zoom-panel">
          <div className="diagram-zoom-toolbar">
            <strong id="diagram-zoom-title">{title}</strong>
            <div className="diagram-zoom-actions">
              <button
                type="button"
                id="diagram-zoom-out"
                aria-label="Reducir diagrama"
                data-tooltip="Reducir el tamaño del diagrama"
                onClick={() => setScale((current) => Math.max(0.25, current / 1.25))}
              >
                −
              </button>
              <span id="diagram-zoom-level">{Math.round(scale * 100)}%</span>
              <button
                type="button"
                id="diagram-zoom-in"
                aria-label="Ampliar diagrama"
                data-tooltip="Aumentar el tamaño del diagrama"
                onClick={() => setScale((current) => Math.min(4, current * 1.25))}
              >
                +
              </button>
              <button
                type="button"
                id="diagram-zoom-reset"
                data-tooltip="Volver al tamaño original"
                onClick={() => setScale(1)}
              >
                Restablecer
              </button>
              <button
                type="button"
                id="diagram-zoom-close"
                aria-label="Cerrar ventana"
                data-tooltip="Cerrar el diagrama ampliado"
                onClick={close}
              >
                ✕
              </button>
            </div>
          </div>
          <div
            id="diagram-zoom-viewport"
            className="diagram-zoom-viewport"
            tabIndex={0}
            ref={viewportRef}
            data-tooltip="Desplázate para explorar el diagrama; usa Ctrl + rueda para hacer zoom"
          >
            <div id="diagram-zoom-content" className="diagram-zoom-content" ref={contentRef} />
          </div>
          <p className="diagram-zoom-hint">
            Usa + y − para cambiar el tamaño. Desplázate dentro del diagrama para explorar sus
            partes. Pulsa Esc para cerrar.
          </p>
        </div>
      </div>
    </DiagramZoomContext.Provider>
  )
}

export function useDiagramZoom() {
  const context = useContext(DiagramZoomContext)
  if (!context) throw new Error('useDiagramZoom debe usarse dentro de DiagramZoomProvider')
  return context
}
