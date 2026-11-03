import { act } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

/** Minimal controllable IntersectionObserver for jsdom. */
export class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = []
  targets: Element[] = []
  callback: IntersectionObserverCallback
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    MockIntersectionObserver.instances.push(this)
  }
  observe(el: Element) {
    this.targets.push(el)
  }
  unobserve() {}
  disconnect() {
    this.targets = []
  }
  takeRecords() {
    return []
  }
}

/** Installs the mock for every test in the calling file. */
export function mockIntersectionObserver() {
  beforeEach(() => {
    MockIntersectionObserver.instances = []
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  })
  afterEach(() => {
    vi.unstubAllGlobals()
  })
}

/**
 * Fires an intersection change for every observer watching the element matching `selector`.
 * `top` is the element's boundingClientRect.top (negative = above the viewport, i.e. scrolled past).
 */
export function setInView(selector: string, isIntersecting: boolean, top = isIntersecting ? 0 : 10_000) {
  const target = document.querySelector(selector)
  if (!target) throw new Error(`No element for ${selector}`)
  act(() => {
    for (const io of MockIntersectionObserver.instances) {
      if (io.targets.includes(target)) {
        const entry = { isIntersecting, target, boundingClientRect: { top } as DOMRectReadOnly }
        io.callback([entry as IntersectionObserverEntry], io as unknown as IntersectionObserver)
      }
    }
  })
}

/** Scrolls a sentinel above the viewport (scrolled past) or back into view. */
export const scrollPast = (selector: string, past = true) => setInView(selector, !past, past ? -100 : 0)

export const scrollPastTop = (past = true) => scrollPast('[data-sentinel="top"]', past)
export const scrollPastFold = (past = true) => scrollPast('[data-sentinel="fold"]', past)
export const setFooterInView = (inView: boolean) => setInView('footer.site-footer', inView)
