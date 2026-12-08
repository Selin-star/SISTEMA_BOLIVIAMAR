import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const SectionGuideContext = createContext(null)

export function SectionGuideProvider({ children }) {
  const [entry, setEntry] = useState(null)
  const timer = useRef(null)

  const closeGuide = useCallback(() => {
    clearTimeout(timer.current)
    setEntry(null)
  }, [])

  const scheduleGuide = useCallback((nextEntry) => {
    if (!nextEntry) return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setEntry(nextEntry), 220)
  }, [])

  const showGuide = useCallback((nextEntry) => {
    if (!nextEntry) return
    clearTimeout(timer.current)
    setEntry(nextEntry)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeGuide()
    }
    window.addEventListener('scroll', closeGuide, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      clearTimeout(timer.current)
      window.removeEventListener('scroll', closeGuide)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [closeGuide])

  return (
    <SectionGuideContext.Provider value={{ scheduleGuide, showGuide, closeGuide }}>
      {children}
      {entry &&
        createPortal(
          <div className="guide-overlay guide-hover-preview">
            <section className="guide-dialog">
              <div className="guide-heading">
                <span className="guide-emoji" aria-hidden="true">
                  {entry.emoji}
                </span>
                <div>
                  <h2 id="guide-title">{entry.title}</h2>
                  <p className="guide-subtitle">{entry.subtitle}</p>
                </div>
              </div>
              <div className="guide-rule" />
              <p id="guide-description">{entry.description}</p>
              <div className="guide-tags">
                {entry.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </section>
          </div>,
          document.body,
        )}
    </SectionGuideContext.Provider>
  )
}

export function useSectionGuide() {
  const context = useContext(SectionGuideContext)
  if (!context) throw new Error('useSectionGuide debe usarse dentro de SectionGuideProvider')
  return context
}
