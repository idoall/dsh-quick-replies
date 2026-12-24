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
> **Supports DSH `0.4.0-alpha.1` and every DSH release below `0.4.0`** — from the `0.1.7` line onward, including every `0.3.0` RC, `0.3.0`, and every `0.4.0` pre-release (`0.4.0-alpha.1` … RC); `0.4.0` stable and above are not declared. Compatibility checked against `0.4.0-alpha.1` (npm `alpha`); a new DSH RC no longer needs a new plugin release. Plugin `0.1.31`.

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

You need DeepSeek Harness with a Web profile. The plugin requires Node.js 20 or newer, but DSH `0.4.0-alpha.1` itself requires **Node.js 24.22.3 or newer in the 24.x line, or 26.13.1 or newer** (Node 25 is not supported); follow the stricter host requirement.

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

Current release `0.1.31` declares support for **every DSH release below `0.4.0`** — from `0.1.7-alpha.2` onward, including all `0.3.0` RCs, `0.3.0`, and every `0.4.0` pre-release — and has been compatibility-checked against DSH `0.4.0-alpha.1` (npm `alpha`). npm `latest` remains `0.3.0-rc.4` and `next` is `0.3.0-rc.5`.

DSH `0.4.0-alpha.1` keeps the React 19.3 client runtime and the `24.22.3+` / `26.13.1+` host Node.js floor, and moves the framework line to Cordis `4.2.2-alpha.3`, Schemastery `3.20.2-alpha.3` and loader / include / group `1.2.2-alpha.3`; the development dependencies follow. Between `0.3.0-rc.4` and `0.4.0-alpha.1` the upgrade guides hold 5 items under `v0.3.0-rc.3`, 13 under `v0.3.0-rc.4` and 11 under `v0.4.0-alpha.1`. Only the Cordis associated-service-key rename reaches a surface this plugin uses: `remote.<namespace>` becomes `remote:<namespace>`, so `remote.settings` is now `remote:settings`. The plugin injects and resolves `remote:settings` first and keeps `remote.settings` as the fallback for older DSH releases; 0.4.0-alpha.1 also silently normalizes the dotted key, but the plugin no longer relies on that temporary layer. The other guides cover host-side agents, compaction, credentials, CUA, forges, sessions/persistence, SSH, subagents, workspaces, schedules, jobs and auxiliary models. Of the directly consumed packages, `dsh-settings` and `dsh-client-ui-react` differ only in a locale file; `dsh-api-remotes` keeps `settings/describe` and `settings/mutate` byte-identical while `session/prompt` and `session/updateQueue` differ only in source-line metadata; `dsh-api-session-controller` still exposes `prompt(content, mode, signal?, requestId?)`, `binding()` and `scope()`, and the five input phases are unchanged; `dsh-client-ui-conversation` keeps the `conversation.input.dock` slot (list, session, InputZone owner); `dsh-client-ui-settings` keeps `configForms.get(...)` with `getSnapshot` / `subscribe` / `mutate`; `dsh-client-connection` keeps `state.getSnapshot()` (`connected` / `connecting` / `disconnected`) and `connection/reset`.

The engine and settings peer ranges are one clause per DSH line, each anchored with a prerelease comparator: `… || >=0.3.0-0 <0.4.0 || >=0.4.0-0 <0.4.0`. DSH's own gate (`includePrerelease`) accepts every version below `0.4.0` from `0.1.7-alpha.2` onward, including `0.3.1` and the `0.4.0` alpha/RC pre-releases; strict default node-semver accepts every published line the same way (all `0.3.0` RCs, `0.3.0`, all `0.4.0` pre-releases). `0.4.0` stable, `0.4.1` and above are rejected; `0.1.7-alpha.1` and older stay outside the supported range. No per-RC plugin bump is needed any more.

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
| `0.1.30` | `0.3.0-rc.4` | DSH npm `latest` and `next` at the time; compatibility declared as a range for every DSH release below `0.3.1`; framework devDependencies at Cordis `4.2.1` / Schemastery `3.20.1` / loader / include / group `1.2.1`, settings `0.3.0-rc.4`; no product code change |
| **`0.1.31`** | **`0.4.0-alpha.1`** | Current release; compatibility declared as a range for every DSH release below `0.4.0` (from `0.1.7-alpha.2`, including `0.4.0` pre-releases); `remote:settings` service key with dotted fallback; framework devDependencies at Cordis `4.2.2-alpha.3` / Schemastery `3.20.2-alpha.3` / loader / include / group `1.2.2-alpha.3`, settings `0.4.0-alpha.1` |

The latest check covers official package contracts, typechecks, unit/UI tests and built artifacts — the client half was loaded under React `19.3.1` with a require table that rejects any unexpected module, and the host half ran against the settings API of `0.4.0-alpha.1`. DSH's own `evaluatePluginCompatibility` accepts `0.1.31` on `0.4.0-alpha.1`; strict node-semver accepts all `0.3.0` RCs, `0.3.0` and every `0.4.0` pre-release, and rejects `0.4.0`, `0.4.1` and `0.5.0-alpha.1`. Live browser interaction was not verified here: the GUI returns HTTP 401 on the Host. The compatibility check itself changed no profile configuration or other workspace plugin.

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
