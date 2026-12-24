import { readFileSync } from 'node:fs'
import semver from 'semver'
import { describe, expect, it } from 'vitest'

const read = (path: string): string => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
const manifest = JSON.parse(read('package.json'))
const currentDsh = manifest.devDependencies['@deepseek-ai/dsh-settings'] as string
const engine = manifest.dsh.engines.dsh as string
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

  it('declares the same open-ended DSH range in engine and settings peer', () => {
    expect(manifest.peerDependencies['@deepseek-ai/dsh-settings']).toBe(engine)
    // One clause per DSH minor line, each with a prerelease comparator on that
    // line, so default node-semver (which rejects prereleases without one)
    // and DSH's own gate (includePrerelease) both accept every RC of a line.
    // The policy is "everything below 0.4.0", including the 0.4.0 pre-releases:
    // no per-RC plugin release. The last clause gives 0.4.0 prereleases a
    // comparator on their own tuple so strict node-semver admits them too.
    expect(engine).toBe([
      '>=0.1.7-alpha.2 <0.2.0-0',
      '>=0.2.0-0 <0.2.1-0',
      '>=0.2.1-0 <0.2.2-0',
      '>=0.2.2-0 <0.2.3-0',
      '>=0.2.3-0 <0.3.0-0',
      '>=0.3.0-0 <0.4.0',
      '>=0.4.0-0 <0.4.0',
    ].join(' || '))
  })

  it('admits every DSH release below 0.4.0 without a per-RC plugin bump', () => {
    const gate = (version: string) => semver.satisfies(version, engine, { includePrerelease: true })
    for (const version of [
      '0.1.7-alpha.2', '0.1.7-rc.1', '0.1.7-rc.2',
      '0.2.0-rc.1', '0.2.1-alpha.1', '0.2.1-rc.5',
      '0.2.2-alpha.2', '0.2.2-rc.5', '0.2.3-alpha.2', '0.2.3-alpha.4',
      '0.3.0-alpha.1', '0.3.0-rc.1', '0.3.0-rc.2', '0.3.0-rc.3', '0.3.0-rc.4', '0.3.0-rc.5', '0.3.0',
      '0.4.0-0', '0.4.0-1', '0.4.0-alpha.1', '0.4.0-rc.1', '0.4.0-rc.99',
    ]) {
      expect(gate(version), version).toBe(true)
    }
    for (const version of ['0.1.7-alpha.1', '0.4.0', '0.4.1-alpha.0', '0.4.1', '0.5.0-alpha.1', '1.0.0']) {
      expect(gate(version), version).toBe(false)
    }
    // Strict node-semver (no includePrerelease) must accept the whole 0.3.0
    // and 0.4.0 pre-release lines too, so consumers that do not enable
    // prereleases need no bump at each RC; older lines stay covered likewise.
    for (const version of [
      '0.2.1-rc.5', '0.2.2-rc.5', '0.2.3-alpha.4',
      '0.3.0-alpha.1', '0.3.0-rc.1', '0.3.0-rc.4', '0.3.0-rc.5', '0.3.0-rc.99', '0.3.0',
      '0.4.0-0', '0.4.0-1', '0.4.0-alpha.1', '0.4.0-rc.99',
    ]) {
      expect(semver.satisfies(version, engine), version).toBe(true)
    }
    for (const version of ['0.4.0', '0.4.1-alpha.0', '0.4.1', '0.5.0-alpha.1']) {
      expect(semver.satisfies(version, engine), version).toBe(false)
    }
  })

  it('records the running DSH release as compatible and keeps the matrix inside the range', () => {
    const matrix = manifest.dsh.compatibility.dshReleases as Record<string, string>
    expect(matrix[currentDsh]).toBe('compatible')
    for (const [version, status] of Object.entries(matrix)) {
      expect(status, version).toBe('compatible')
      expect(semver.satisfies(version, engine, { includePrerelease: true }), version).toBe(true)
    }
  })

  it('aligns framework development dependencies with the running DSH framework line', () => {
    // DSH 0.4.0-alpha.1 peers Cordis ~4.2.2-alpha.3, Schemastery
    // ~3.20.2-alpha.3 and loader / include / group ~1.2.2-alpha.3.
    // The workspace copies are what `tsc` typechecks against, so they must
    // follow the running DSH.
    expect(manifest.devDependencies['@deepseek-ai/cordis']).toBe('~4.2.2-alpha.3')
    expect(manifest.devDependencies['@deepseek-ai/schemastery']).toBe('~3.20.2-alpha.3')
    for (const name of [
      '@deepseek-ai/cordis-plugin-loader',
      '@deepseek-ai/cordis-plugin-include',
      '@deepseek-ai/cordis-plugin-group',
    ]) {
      expect(manifest.devDependencies[name], name).toBe('~1.2.2-alpha.3')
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
