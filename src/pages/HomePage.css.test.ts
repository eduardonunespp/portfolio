/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const read = (file: string) => readFileSync(resolve(process.cwd(), file), 'utf8')
const css = read('src/pages/HomePage.css')
const tsx = read('src/pages/HomePage.tsx')

describe('HomePage.css', () => {
  it('zooms the selected-work screenshot on hover', () => {
    expect(css).toMatch(/\.home-work:hover \.home-work__media img\s*\{\s*transform: scale\(1\.025\);/)
  })

  it('only references home-work classes that HomePage.tsx renders', () => {
    const used = new Set(css.match(/\.home-work[\w-]*/g)?.map((c) => c.slice(1)))
    for (const cls of used) expect(tsx).toContain(cls)
    // Guard against the old selector pointing at the Projects page class.
    expect(css).not.toMatch(/\.home-work[^{]*\.work__/)
  })
})
