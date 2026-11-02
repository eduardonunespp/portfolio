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

/** Fires an intersection change for every observer watching the element matching `selector`. */
export function setInView(selector: string, isIntersecting: boolean) {
  const target = document.querySelector(selector)
  if (!target) throw new Error(`No element for ${selector}`)
  act(() => {
    for (const io of MockIntersectionObserver.instances) {
      if (io.targets.includes(target)) {
        io.callback([{ isIntersecting, target } as IntersectionObserverEntry], io as unknown as IntersectionObserver)
      }
    }
  })
}

export const setHeaderInView = (inView: boolean) => setInView('header.site-header', inView)
export const setFooterInView = (inView: boolean) => setInView('footer.site-footer', inView)
