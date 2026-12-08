import { useEffect, useRef, useState } from 'react'
import { diagrams } from '../../data/diagrams.js'
import { markDiagramReady, registerDiagram } from '../../lib/reportPrint.js'

let mermaidPromise = null
let renderCounter = 0

const getMermaid = () => {
  if (!mermaidPromise) {
    mermaidPromise = import('../../lib/mermaid.js').then((module) => module.default)
  }
  return mermaidPromise
}

export function MermaidDiagram({ id }) {
  const [markup, setMarkup] = useState('')
  const [error, setError] = useState('')
  const [shouldRender, setShouldRender] = useState(false)
  const holderRef = useRef(null)
  const code = diagrams[id]

  useEffect(() => registerDiagram(id), [id])

  useEffect(() => {
    const renderNow = () => setShouldRender(true)
    window.addEventListener('boliviamar:render-diagrams', renderNow)
    return () => window.removeEventListener('boliviamar:render-diagrams', renderNow)
  }, [])

  useEffect(() => {
    if (markup || error) markDiagramReady(id)
  }, [markup, error, id])

  useEffect(() => {
    if (shouldRender) return undefined
    const node = holderRef.current
    if (!node) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setShouldRender(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true)
          observer.disconnect()
        }
      },
      { rootMargin: '700px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [shouldRender])

  useEffect(() => {
    if (!shouldRender) return undefined

    let active = true
    const renderId = `mermaid-${id}-${++renderCounter}`

    getMermaid()
      .then((mermaid) => mermaid.render(renderId, code))
      .then((result) => {
        if (active) setMarkup(result.svg)
      })
      .catch((renderError) => {
        if (active) setError(renderError.message)
      })

    return () => {
      active = false
    }
  }, [shouldRender, id, code])

  if (error) {
    return (
      <div className="mermaid" ref={holderRef} style={{ color: '#b42318', fontSize: 13 }}>
        No se pudo renderizar el diagrama.
      </div>
    )
  }

  if (!markup) {
    return (
      <div className="mermaid" ref={holderRef}>
        <span className="mermaid-loading">Cargando diagrama…</span>
      </div>
    )
  }

  return <div className="mermaid" ref={holderRef} dangerouslySetInnerHTML={{ __html: markup }} />
}
