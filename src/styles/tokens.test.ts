/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Read from disk: Vitest runs with `css: false`, which empties CSS imports (incl. ?raw).
const tokens = readFileSync(resolve(process.cwd(), 'src/styles/tokens.css'), 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
)

/** Custom properties declared in every rule whose selector mentions data-theme. */
function themeBlockProps(css: string): string[] {
  const props: string[] = []
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!selector.includes('data-theme')) continue
    for (const [, name] of body.matchAll(/(--[\w-]+)\s*:/g)) props.push(name)
  }
  return props
}

const colorTokens = new Set(['--ink', '--paper', '--text-2', '--text-3', '--muted', '--line', '--soft'])

describe('tokens.css', () => {
  it('finds both theme blocks', () => {
    expect(themeBlockProps(tokens)).toContain('--ink')
  })

  // Regression: a layout token inside [data-theme] beats the :root media query,
  // so light pages kept a 32px gutter at 360px.
  it('keeps theme selectors to color tokens only', () => {
    const offenders = themeBlockProps(tokens).filter((p) => !colorTokens.has(p))
    expect(offenders).toEqual([])
  })

  it('declares --gutter (incl. the phone override) on :root only', () => {
    const gutterRules = [...tokens.matchAll(/([^{}]+)\{[^{}]*--gutter\s*:/g)].map(([, s]) => s.trim())
    expect(gutterRules).toEqual([':root', ':root'])
  })
})
