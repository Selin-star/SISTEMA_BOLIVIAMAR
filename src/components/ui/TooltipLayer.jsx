import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const SHOW_DELAY = 150
const TOUCH_DELAY = 420
const TOUCH_VISIBLE = 2800
const TOOLTIP_ID = 'ts-tooltip-live'
const TARGET_SELECTOR =
  '[data-tooltip], [title], [aria-label], a[href], button, input, select, textarea, [role="button"], summary'
const INTERACTIVE_SELECTOR =
  'button, a, [role="button"], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])'

const cleanText = (value) =>
  String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160)

const readTarget = (node) => {
  if (!(node instanceof Element)) return null
  const target = node.closest(TARGET_SELECTOR)
  if (!target) return null
  if (target.closest('[data-tooltip-ignore="true"], .ts-tooltip')) return null
  if (!target.matches(INTERACTIVE_SELECTOR)) return null
  return target
}

const resolveText = (target) => {
  const explicit = target.getAttribute('data-tooltip')
  if (explicit) return cleanText(explicit)

  const title = target.getAttribute('title')
  if (title) return cleanText(title)

  const label = target.getAttribute('aria-label')
  if (label) return cleanText(label)

  const placeholder = target.getAttribute('placeholder')
  if (placeholder) return cleanText(placeholder)

  if (/^(INPUT|SELECT|TEXTAREA)$/i.test(target.tagName)) return ''

  const text = cleanText(target.textContent)
  if (text && text.length <= 80) return text
  return ''
}

/**
 * Capa global de tooltips. Lee `data-tooltip`, `title` o `aria-label` de
 * cualquier elemento interactivo y muestra una descripción accesible al pasar
 * el cursor, al enfocar con el teclado o al mantener presionado en táctil.
 */
export function TooltipLayer() {
  const [active, setActive] = useState(null)
  const [position, setPosition] = useState(null)
  const tooltipRef = useRef(null)
  const showTimer = useRef(null)
  const hideTimer = useRef(null)
  const touchTimer = useRef(null)
  const touchHideTimer = useRef(null)
  const lastPointerType = useRef('mouse')
  const originalTitle = useRef(new WeakMap())
  const originalDescribedBy = useRef(new WeakMap())

  const clearTimers = useCallback(() => {
    window.clearTimeout(showTimer.current)
    window.clearTimeout(hideTimer.current)
    window.clearTimeout(touchTimer.current)
    window.clearTimeout(touchHideTimer.current)
    showTimer.current = null
    hideTimer.current = null
    touchTimer.current = null
    touchHideTimer.current = null
  }, [])

  const restoreAccessibility = useCallback((target) => {
    if (!target) return
    const savedTitle = originalTitle.current.get(target)
    if (savedTitle != null && !target.hasAttribute('title')) {
      target.setAttribute('title', savedTitle)
    }
    originalTitle.current.delete(target)

    const savedDescribedBy = originalDescribedBy.current.get(target)
    if (savedDescribedBy != null) {
      if (savedDescribedBy) target.setAttribute('aria-describedby', savedDescribedBy)
      else target.removeAttribute('aria-describedby')
    }
    originalDescribedBy.current.delete(target)
  }, [])

  const hide = useCallback(() => {
    clearTimers()
    setActive((current) => {
      if (current?.target) restoreAccessibility(current.target)
      return null
    })
    setPosition(null)
  }, [clearTimers, restoreAccessibility])

  const show = useCallback((target) => {
    const text = resolveText(target)
    if (!text) return
    clearTimers()

    const nativeTitle = target.getAttribute('title')
    if (nativeTitle != null) {
      originalTitle.current.set(target, nativeTitle)
      target.removeAttribute('title')
    }

    const currentDescribedBy = target.getAttribute('aria-describedby')
    if (currentDescribedBy == null || !currentDescribedBy.split(/\s+/).includes(TOOLTIP_ID)) {
      originalDescribedBy.current.set(target, currentDescribedBy || '')
      target.setAttribute(
        'aria-describedby',
        [currentDescribedBy, TOOLTIP_ID].filter(Boolean).join(' '),
      )
    }

    setPosition(null)
    setActive({ target, text })
  }, [clearTimers])

  useLayoutEffect(() => {
    if (!active || !tooltipRef.current) return
    const targetRect = active.target.getBoundingClientRect()
    const tooltipRect = tooltipRef.current.getBoundingClientRect()
    const gap = 10
    const viewportGap = 10

    let placement = 'top'
    let top = targetRect.top - tooltipRect.height - gap
    if (top < viewportGap) {
      placement = 'bottom'
      top = targetRect.bottom + gap
    }

    let left = targetRect.left + targetRect.width / 2 - tooltipRect.width / 2
    left = Math.min(Math.max(viewportGap, left), window.innerWidth - tooltipRect.width - viewportGap)

    setPosition({ top, left, placement })
  }, [active])

  useEffect(() => {
    if (!active) return undefined

    const handleScrollOrResize = () => hide()
    window.addEventListener('scroll', handleScrollOrResize, true)
    window.addEventListener('resize', handleScrollOrResize)
    return () => {
      window.removeEventListener('scroll', handleScrollOrResize, true)
      window.removeEventListener('resize', handleScrollOrResize)
    }
  }, [active, hide])

  useEffect(() => {
    const handlePointerOver = (event) => {
      if (event.pointerType === 'touch') return
      const target = readTarget(event.target)
      if (!target) return
      lastPointerType.current = event.pointerType || 'mouse'
      if (active?.target === target) return

      window.clearTimeout(showTimer.current)
      window.clearTimeout(hideTimer.current)
      window.clearTimeout(touchTimer.current)
      showTimer.current = window.setTimeout(() => show(target), SHOW_DELAY)
    }

    const handlePointerOut = (event) => {
      if (event.pointerType === 'touch') return
      const target = readTarget(event.target)
      if (!target) return
      if (event.relatedTarget instanceof Node && target.contains(event.relatedTarget)) return
      window.clearTimeout(showTimer.current)
      hide()
    }

    const handlePointerDown = (event) => {
      lastPointerType.current = event.pointerType || 'mouse'
      window.clearTimeout(touchTimer.current)
      window.clearTimeout(touchHideTimer.current)

      if (event.pointerType === 'mouse') {
        hide()
        return
      }

      const target = readTarget(event.target)
      if (!target) return
      touchTimer.current = window.setTimeout(() => {
        show(target)
        touchHideTimer.current = window.setTimeout(hide, TOUCH_VISIBLE)
      }, TOUCH_DELAY)
    }

    const handlePointerUp = () => {
      window.clearTimeout(touchTimer.current)
      touchTimer.current = null
    }

    const handleFocusIn = (event) => {
      const target = readTarget(event.target)
      if (!target) return
      if (lastPointerType.current !== 'mouse' && !target.matches(':focus-visible')) return
      show(target)
    }

    const handleFocusOut = (event) => {
      const target = readTarget(event.target)
      if (!target) return
      if (event.relatedTarget instanceof Node && target.contains(event.relatedTarget)) return
      hide()
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') hide()
    }

    document.addEventListener('pointerover', handlePointerOver, true)
    document.addEventListener('pointerout', handlePointerOut, true)
    document.addEventListener('pointerdown', handlePointerDown, true)
    document.addEventListener('pointerup', handlePointerUp, true)
    document.addEventListener('pointercancel', handlePointerUp, true)
    document.addEventListener('focusin', handleFocusIn, true)
    document.addEventListener('focusout', handleFocusOut, true)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerover', handlePointerOver, true)
      document.removeEventListener('pointerout', handlePointerOut, true)
      document.removeEventListener('pointerdown', handlePointerDown, true)
      document.removeEventListener('pointerup', handlePointerUp, true)
      document.removeEventListener('pointercancel', handlePointerUp, true)
      document.removeEventListener('focusin', handleFocusIn, true)
      document.removeEventListener('focusout', handleFocusOut, true)
      document.removeEventListener('keydown', handleKeyDown)
      clearTimers()
    }
  }, [active, clearTimers, hide, show])

  useEffect(() => () => clearTimers(), [clearTimers])

  if (!active) return null

  return createPortal(
    <div
      id={TOOLTIP_ID}
      ref={tooltipRef}
      role="tooltip"
      className={`ts-tooltip${position ? ' is-visible' : ''}`}
      data-placement={position?.placement || 'top'}
      style={{
        top: `${position?.top ?? 0}px`,
        left: `${position?.left ?? 0}px`,
      }}
    >
      {active.text}
    </div>,
    document.body,
  )
}
