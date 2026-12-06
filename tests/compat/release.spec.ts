import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (path: string): string => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
const manifest = JSON.parse(read('package.json'))
const currentDsh = manifest.devDependencies['@deepseek-ai/dsh-settings'] as string
const tag = `v${manifest.version}`

describe('release consistency', () => {
  it('keeps both READMEs and bilingual release notes on the package and DSH versions', () => {
    for (const file of ['README.md', 'README.zh.md']) {
      const text = read(file)
      expect(text).toContain(`**\`${manifest.version}\`**`)
      expect(text).toContain(`**\`${currentDsh}\``)
      expect(text).toContain('pnpm install\npnpm run build\npnpm run test')
    }
    const notes = read(`docs/releases/${tag}.md`)
    expect(notes).toContain(`<h3 id="cn-${tag}">`)
    expect(notes).toContain(`<h3 id="en-${tag}">`)
    expect(notes.split('---')[0]).toContain(currentDsh)
    expect(notes.split('---')[1]).toContain(currentDsh)
    expect(read('CHANGELOG.md')).toContain(`## ${manifest.version} —`)
  })

  it('declares each verified DSH prerelease in both engine and settings peer ranges', () => {
    const engine = manifest.dsh.engines.dsh as string
    const peer = manifest.peerDependencies['@deepseek-ai/dsh-settings'] as string
    expect(peer).toBe(engine)
    for (const version of [currentDsh, '0.2.3-alpha.4', '0.2.2-alpha.3', '0.2.1-rc.5']) {
      expect(engine.split(' || ')).toContain(version)
      expect(manifest.dsh.compatibility.dshReleases[version]).toBe('compatible')
    }
  })

  it('marks every exact prerelease in the engine range as compatible', () => {
    const engine = manifest.dsh.engines.dsh as string
    const exactVersions = engine.split(' || ').filter(part => /^\d+\.\d+\.\d+-/.test(part))
    expect(exactVersions.length).toBeGreaterThan(0)
    for (const version of exactVersions) {
      expect(manifest.dsh.compatibility.dshReleases[version]).toBe('compatible')
    }
    // A range alone never proves a prerelease was checked: the running DSH
    // release must also be named exactly.
    expect(exactVersions).toContain(currentDsh)
  })

  it('aligns framework development dependencies with the running DSH framework line', () => {
    // DSH 0.2.3-alpha.4 peers Cordis ~4.2.0-alpha.3 and Schemastery
    // ~3.20.0-alpha.3, and loader / include / group moved to the same alpha.
    // The workspace copies are what `tsc` typechecks against, so they must
    // follow the running DSH instead of trailing it by an alpha.
    expect(manifest.devDependencies['@deepseek-ai/cordis']).toBe('~4.2.0-alpha.3')
    expect(manifest.devDependencies['@deepseek-ai/schemastery']).toBe('~3.20.0-alpha.3')
    for (const name of [
      '@deepseek-ai/cordis-plugin-loader',
      '@deepseek-ai/cordis-plugin-include',
      '@deepseek-ai/cordis-plugin-group',
    ]) {
      expect(manifest.devDependencies[name], name).toBe('~1.2.0-alpha.3')
    }
  })

  it('runs the Client half on the React 19 module table DSH ships', () => {
    // DSH 0.2.3-alpha.3 hands client plugins React 19.3; the bundle leaves
    // react / react-dom external, so the workspace copy the artifact specs
    // load must be the same major.
    expect(manifest.devDependencies.react).toMatch(/^\^19\./)
    expect(manifest.devDependencies['react-dom']).toMatch(/^\^19\./)
    expect(manifest.devDependencies['@types/react']).toMatch(/^~?19\./)
    expect(manifest.devDependencies['@types/react-dom']).toMatch(/^~?19\./)
  })

  it('ships bilingual documentation and builds before artifact tests in release paths', () => {
    for (const file of ['README.md', 'README.zh.md', 'CHANGELOG.md']) {
      expect(manifest.files).toContain(file)
    }
    for (const file of ['.github/workflows/ci.yml', '.github/workflows/release.yml']) {
      const workflow = read(file)
      expect(workflow.indexOf('- run: pnpm run build')).toBeGreaterThan(-1)
      expect(workflow.indexOf('- run: pnpm run build')).toBeLessThan(workflow.indexOf('- run: pnpm run test'))
    }
    expect(manifest.scripts.verify).toMatch(/^pnpm run build && pnpm run test/)
  })
})
