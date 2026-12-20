<h1 align="center">DSH Quick Replies</h1>

<p align="center">Manageable one-tap replies in the DeepSeek Harness session composer.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-quick-replies"><img src="https://img.shields.io/npm/v/dsh-quick-replies?label=npm&color=CB3837" alt="npm version"></a>
  <a href="https://github.com/idoall/dsh-quick-replies/actions/workflows/ci.yml"><img src="https://github.com/idoall/dsh-quick-replies/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0F172A" alt="MIT"></a>
</p>

<p align="center">English | <a href="README.zh.md">中文</a></p>

<p align="center">
  <a href="#what-it-does">What it does</a> ·
  <a href="#install">Install</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#compatibility">Compatibility</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

> A DeepSeek Harness community plugin. It mounts above the session composer and never modifies DSH source.
>
> **Supports DSH `0.3.0-rc.4` and every DSH release below `0.3.1`** — from the `0.1.7` line onward, including every `0.3.0` RC and the `0.3.0` line. Compatibility checked against `0.3.0-rc.4` (npm `latest` and `next`); a new DSH RC no longer needs a new plugin release. Plugin `0.1.30`.

A row of stored text chips sits above the input. Tapping one sends it as an ordinary user message: queued while the session is idle, steered at the next safe boundary while it runs. The plugin never rewrites your draft, never cancels anything, and never stops work.

The reply library is one Host settings entry (`dsh-quick-replies`), so every browser and device on the same Host sees the same chips. Folding is remembered per browser.

<p align="center">
  <img src="./assets/ui.png" width="100%" alt="DeepSeek Harness composer with the Quick Replies bar: chips such as continue, plus and manage buttons, and the message input">
</p>

## What it does

- **One tap to send.** Store short phrases (like “continue”) as chips and send them as plain text.
- **Queue when idle, steer when running.** It never claims to interrupt a turn; DSH decides the timing.
- **Your draft stays put.** Sending goes through the session's public `prompt` API. Text, references, images and cursor are untouched.
- **Manageable.** Add, edit, delete, enable/disable, reorder, import and export JSON.
- **Folds when space is tight.** Narrow layouts collapse to one row; long lists scroll inside the bar.
- **Blank-session guard.** A session with no history refuses to send, so a “continue” chip cannot create an empty conversation by accident.

## Install

You need DeepSeek Harness with a Web profile. The plugin requires Node.js 20 or newer, but DSH `0.3.0-rc.4` itself requires **Node.js 24.22.3 or newer in the 24.x line, or 26.13.1 or newer** (Node 25 is not supported); follow the stricter host requirement.

```sh
dsh plugin --profile web add dsh-quick-replies@latest
```

Working from DSH source instead:

```sh
corepack enable; pnpm install
pnpm dsh plugin --profile web add dsh-quick-replies@latest
```

Or from the plugin market:

```sh
dsh plugin --profile web add dshmarket
```

Restart DSH, then look for dsh-quick-replies under **Settings → Plugin market**.

Local development links this repo instead:

```sh
pnpm install
pnpm run build
dsh plugin --profile web add "link:$(pwd)"
```

Refresh the web UI after installing. The reply library is stored as that entry's `config` in the profile's `cordis.patch.yml` (`~/.dsh/profiles/<profile>/cordis.patch.yml`), not in the plugin directory — so reinstalling or upgrading the plugin leaves your chips alone.

## Usage

1. Open a session that already has messages.
2. The bar appears above the composer. Narrow layouts start folded; tap the title or chevron to expand.
3. Tap a chip to send. An idle session reports it as queued; a running one says it will be handled at the next boundary.
4. Tap **＋** to add a reply — label and body, save, and it appears on the bar.
5. Tap **⚙** to manage: edit, delete, reorder, import or export JSON.

Four defaults ship with the plugin and stay deleted if you delete them: continue, continue after interrupt, what should I do next?, continue after restart.

### LAN pages

**On DSH up to `0.2.1-alpha.1`** the settings client pinned every non-loopback page to memory mode (`persistence = $host.isLoopback ? "host" : "memory"`), so the official form answered `unavailable` and settings-backed surfaces went inert — over a LAN bridge (`dsh-lan-proxy`, `dsh-bridge`, `dsh-mobile`) this bar showed “Reply library unavailable”. The plugin answers with the same public Remote the official settings client talks to, so reads, edits and import/export keep working against the one shared Host entry, and a refused write shows a conflict rather than silently overwriting.

**`0.2.1-alpha.3` dropped that pin**, and the Host never gated settings by origin, so a non-loopback page now gets the official settings form like a loopback one; the fallback above stays for older DSH and goes unused there.

If you would rather have DSH's stock policy — a non-loopback page never persists settings — stay on plugin `0.1.2`, or let the bridge declare itself the Host by injecting this into the served HTML before `__DSH_BOOT__`:

```js
window.__DSH_TRANSPORT__ = { fetch: (input, init) => window.fetch(input, init), ownsHost: true }
```

`ctx.connection.isLoopback` then reads true and the surfaces that still gate on it come back. The `dsh-mobile` gateway already does this.

## Compatibility

Current release `0.1.30` declares support for **every DSH release below `0.3.1`** — from `0.1.7-alpha.2` onward, including all `0.3.0` RCs and `0.3.0` — and has been compatibility-checked against DSH `0.3.0-rc.4` (npm `latest` and `next`). `0.3.0-alpha.1` remains on npm's `alpha` tag.

DSH `0.3.0-rc.4` keeps the React 19.3 client runtime and the `24.22.3+` / `26.13.1+` host Node.js floor. Between the last checked release `0.3.0-rc.2` and `0.3.0-rc.4` there are **no** upgrade-guide entries (the index ends at `v0.3.0-rc.2`). All seven directly consumed official packages were compared file by file: six differ only in `package.json` and their bundled READMEs; `dsh-api-remotes` has a regenerated `lib/client.js` whose remote registry grows from 170 to 172 entries — the two new `userQuestions/holdTimeout` and `userQuestions/watchTimeout` remotes, plus description edits to `userQuestions/answer` and `userQuestions/attachWait`. Every other remote descriptor, including `settings/describe`, `settings/mutate`, `session/prompt` and `session/updateQueue`, is byte-identical, and `prompt` / `binding` / `scope` / `updateQueue`, `conversation.input.dock`, the input-phase union, `settings.configure`, `configForms.get` and `settings/document-updated` did not move. The framework line moves by patch releases — Cordis `4.2.1`, Schemastery `3.20.1`, loader / include / group `1.2.1` — and the development dependencies follow; the existing peer ranges (`~4.2.0-alpha.1`, `~3.20.0-alpha.1`) already accept them, so only the settings peer string follows the engine range. The built bundles are byte-identical to `0.1.29`.

The engine and settings peer ranges are now one clause per DSH minor line, each anchored with a prerelease comparator (`>=0.3.0-0 <0.3.1-0` …). Both DSH's own gate (`includePrerelease`) and strict default node-semver therefore accept every DSH release below `0.3.1`, and reject `0.3.1-0`, `0.3.1` and anything above; `0.1.7-alpha.1` and older stay outside the supported range. No per-RC plugin bump is needed any more.

| Plugin | DSH | Notes |
| --- | --- | --- |
| `0.1.0`–`0.1.1` | `0.1.2-rc.1` | |
| `0.1.2` | `0.1.5-rc.1` | |
| `0.1.3` | `0.1.5-rc.1` | Use this one on DSH older than `0.1.7-alpha.2` |
| `0.1.4` | `0.1.7-alpha.2` | |
| `0.1.5` | `0.1.7-rc.1` | |
| `0.1.6` | `0.1.7-rc.2` | |
| `0.1.7` | `0.2.0-rc.1` | DSH skips it on `0.2.0-rc.2`; upgrade to `0.1.8`+ |
| `0.1.8` | `0.2.0-rc.2` | |
| `0.1.9` | `0.2.1-alpha.1` | |
| `0.1.10`–`0.1.12` | `0.2.1-alpha.3` | |
| `0.1.13` | `0.2.1-alpha.4` | |
| `0.1.14` | `0.2.1-alpha.5` | |
| `0.1.15` | `0.2.1-rc.2` | |
| `0.1.16` | `0.2.1-rc.3` | |
| `0.1.17` | `0.2.1-rc.4` | |
| `0.1.18` | `0.2.2-alpha.2` | Handles the new `sending` input phase |
| `0.1.19` | `0.2.2-alpha.3` / `0.2.1-rc.5` | Compatibility metadata and release checks updated |
| `0.1.20` | `0.2.2-rc.1` | Development dependencies aligned with Cordis 4.1 / Schemastery 3.19 |
| `0.1.21` | `0.2.2-rc.3` | `0.2.2-rc.2` checked as well; settings development dependency at `0.2.2-rc.3` |
| `0.1.22` | `0.2.2-rc.4` | settings development dependency at `0.2.2-rc.4` |
| `0.1.23` | `0.2.2-rc.5` | settings development dependency at `0.2.2-rc.5` |
| `0.1.24` | `0.2.3-alpha.2` | Cordis 4.2 / Schemastery 3.20 development dependencies; DSH's Node.js floor moved to 24.22.3+ / 26.13.1+ |
| `0.1.25` | `0.2.3-alpha.3` | React 19 client runtime; devDependencies at Cordis `4.2.0-alpha.2` / Schemastery `3.20.0-alpha.2` / settings `0.2.3-alpha.3`; no product code change |
| `0.1.26` | `0.2.3-alpha.4` | devDependencies at Cordis `4.2.0-alpha.3` / Schemastery `3.20.0-alpha.3` / settings `0.2.3-alpha.4`; no product code change |
| `0.1.27` | `0.3.0-alpha.1` | devDependencies at Cordis `4.2.0-alpha.4` / Schemastery `3.20.0-alpha.4` / settings `0.3.0-alpha.1`; no product code change |
| `0.1.28` | `0.3.0-rc.1` | Framework dependencies move to the stable line, devDependencies at Cordis `4.2.0` / Schemastery `3.20.0` / settings `0.3.0-rc.1`; no product code change |
| `0.1.29` | `0.3.0-rc.2` | DSH npm `latest` and `next` at the time; settings development dependency at `0.3.0-rc.2`; no product code change |
| **`0.1.30`** | **`0.3.0-rc.4`** | Current release; compatibility declared as a range for every DSH release below `0.3.1` (from `0.1.7-alpha.2`); framework devDependencies at Cordis `4.2.1` / Schemastery `3.20.1` / loader / include / group `1.2.1`, settings `0.3.0-rc.4`; no product code change |

The latest check covers official package contracts, typechecks, unit/UI tests and built artifacts — the client half was loaded under React `19.3.1` with a require table that rejects any unexpected module, and the host half ran against the settings API of `0.3.0-rc.4`. DSH's own `evaluatePluginCompatibility` accepts `0.1.30` on `0.3.0-rc.4`, and strict node-semver accepts every `0.3.0` RC as well as `0.3.0`; `0.3.1-0`, `0.3.1` and `0.4.0` are rejected. The composed Web profile loads on `0.3.0-rc.4` (`dsh --profile web --dump-config`: exit 0, stderr empty). Live browser interaction was not verified here: the GUI returns HTTP 401 on the Host. No profile configuration or other workspace plugin was changed.

Upgrading from any earlier `0.1.x` needs no data migration and no config change. DSH releases newer than the ones listed are not declared compatible until they are tested; if the plugin is incompatible, disable or uninstall it rather than patching DSH core.

## Uninstall

```sh
dsh plugin --profile web remove dsh-quick-replies
```

Uninstalling keeps your reply library. To wipe it too, export the JSON from Manage first, then delete the `dsh-quick-replies` entry's `config` from the profile's `cordis.patch.yml`.

## Development

```sh
pnpm install
pnpm run build
pnpm run test
```

`pnpm run test` runs `tsc --noEmit` and the vitest projects — shared and Host logic, client logic, jsdom UI specs, and an artifact lane that loads `lib/` the way the harness does. Build first so the artifact lane has something to load.

Pushing a `v*` tag runs GitHub Actions: a version and release-notes gate, tests, pack, npm trusted publishing over OIDC (no `NPM_TOKEN`), and a GitHub Release built from `docs/releases/<tag>.md`.

MIT. See [LICENSE](LICENSE).
