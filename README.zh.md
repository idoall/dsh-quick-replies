<h1 align="center">DSH Quick Replies</h1>

<p align="center">在 DeepSeek Harness 会话输入区提供可管理的快捷回复，一点即发。</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-quick-replies"><img src="https://img.shields.io/npm/v/dsh-quick-replies?label=npm&color=CB3837" alt="npm 版本"></a>
  <a href="https://github.com/idoall/dsh-quick-replies/actions/workflows/ci.yml"><img src="https://github.com/idoall/dsh-quick-replies/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0F172A" alt="MIT"></a>
</p>

<p align="center"><a href="README.md">English</a> | 中文</p>

<p align="center">
  <a href="#能做什么">能做什么</a> ·
  <a href="#安装">安装</a> ·
  <a href="#使用">使用</a> ·
  <a href="#兼容性">兼容性</a> ·
  <a href="CHANGELOG.md">更新记录</a>
</p>

> DeepSeek Harness 社区插件，挂在当前会话输入区上方，不修改 DSH 源码。
>
> **已支持 DSH `0.4.0-alpha.1` 及 `0.4.0` 以下的所有 DSH 版本**——从 `0.1.7` 线起，包括所有 `0.3.0` RC、`0.3.0`，以及所有 `0.4.0` 预发布（`0.4.0-alpha.1` … RC）；`0.4.0` 正式版及以上暂未声明。已针对 `0.4.0-alpha.1`（npm `alpha`）检查兼容性；官方再发新 RC 无需再发插件版本。插件 `0.1.31`。

输入框上方显示一排快捷文本。点击后作为普通用户消息发送：会话空闲时进队列，运行中则在下一个安全边界 steer。不改草稿、不 cancel、不 stop。

回复库是 Host 上的一个设置条目（`dsh-quick-replies`），同一 Host 下所有浏览器和设备看到的是同一份。折叠状态按浏览器分别记住。

<p align="center">
  <img src="./assets/ui.png" width="100%" alt="DeepSeek Harness 输入区上方的快捷回复栏：继续等 chip、添加与管理按钮，以及消息输入框">
</p>

## 能做什么

- **一点即发。** 把常用短句（如「继续」）存成 chip，点击就是一条普通文本消息。
- **空闲 queue、运行中 steer。** 不会声称打断正在跑的回合，实际时机由 DSH 决定。
- **草稿不动。** 发送走会话公开的 `prompt`，正文、引用、图片、光标都保持原样。
- **可管理。** 添加、编辑、删除、启用/停用、排序、JSON 导入导出。
- **窄屏折叠。** 空间不足时折成一行，条目多则在栏内滚动。
- **空会话保护。** 没有历史消息的会话拒绝发送，避免误点开出废会话。

## 安装

需要带 Web profile 的 DeepSeek Harness。插件本身要求 Node.js 20 或更新版本，但 DSH `0.4.0-alpha.1` 要求 **Node.js 24.x 系列中的 24.22.3 或更新版本，或 26.13.1 或更新版本**（不支持 Node 25）；请以宿主更高的要求为准。

```sh
dsh plugin --profile web add dsh-quick-replies@latest
```

直接使用 DSH 源码：

```sh
corepack enable; pnpm install
pnpm dsh plugin --profile web add dsh-quick-replies@latest
```

也可以走插件市场：

```sh
dsh plugin --profile web add dshmarket
```

重启 DSH 后，在 **设置 → 插件市场** 里搜索 dsh-quick-replies。

本地开发改成 link 本仓库：

```sh
pnpm install
pnpm run build
dsh plugin --profile web add "link:$(pwd)"
```

装完刷新 Web 界面。回复库写在该条目的 `config` 里，落在 profile 的 `cordis.patch.yml`（`~/.dsh/profiles/<profile>/cordis.patch.yml`），不在插件目录——所以重装或升级插件都不会动你的条目。

## 使用

1. 打开一个已有消息的会话。
2. 输入区上方出现快捷回复栏。窄屏默认折叠，点标题或箭头展开。
3. 点 chip 发送。空闲会话提示进入队列，运行中的提示将在下一步处理。
4. 点 **＋** 添加：填标题和正文，保存后立刻出现在栏上。
5. 点 **⚙** 管理：编辑、删除、排序、导入/导出 JSON。

默认四条，删掉就不会再回来：继续、中断了请继续、下一步该做什么？、已重启请继续。

### 局域网页面

**在 `0.2.1-alpha.1` 及更早的 DSH 上**，settings 客户端会把每个非回环页面钉成内存模式（`persistence = $host.isLoopback ? "host" : "memory"`），官方表单因此恒答 `unavailable`，依赖设置的界面随之失效——经局域网转发（`dsh-lan-proxy`、`dsh-bridge`、`dsh-mobile`）访问时，本插件显示「回复库不可用」。插件改用与官方 settings 客户端相同的公开 Remote，因此读取、编辑、导入导出仍作用于 Host 上那一份共享条目；写入被拒会明确提示冲突，而不是静默覆盖。

**`0.2.1-alpha.3` 移除了这个钉子**，且 Host 侧从不按来源限制设置，所以非回环页面现在与回环页面一样直接使用官方设置表单；上面的回退通道留给更旧的 DSH，在那边才派上用场。

若你更想保持 DSH 官方策略（非回环页面完全不落地设置），请停留在插件 `0.1.2`；或让转发侧声明宿主身份，在返回的 HTML 中、`__DSH_BOOT__` 之前注入：

```js
window.__DSH_TRANSPORT__ = { fetch: (input, init) => window.fetch(input, init), ownsHost: true }
```

`ctx.connection.isLoopback` 判定会据此为真，仍以此为准的界面一并恢复；`dsh-mobile` 网关就是这么做的。

## 兼容性

当前发布 `0.1.31` 声明支持 **`0.4.0` 以下的所有 DSH 版本**——从 `0.1.7-alpha.2` 起，包括所有 `0.3.0` RC、`0.3.0` 以及所有 `0.4.0` 预发布——并已针对 DSH `0.4.0-alpha.1`（npm `alpha`）检查兼容性。npm `latest` 仍是 `0.3.0-rc.4`，`next` 是 `0.3.0-rc.5`。

DSH `0.4.0-alpha.1` 沿用 **React 19.3** 客户端运行时与 `24.22.3+` / `26.13.1+` 的宿主 Node.js 下限，框架线移到 Cordis `4.2.2-alpha.3`、Schemastery `3.20.2-alpha.3`、loader / include / group `1.2.2-alpha.3`，开发依赖已跟随。`0.3.0-rc.4` → `0.4.0-alpha.1` 的升级指南共 29 条（`v0.3.0-rc.3` 5 条、`v0.3.0-rc.4` 13 条、`v0.4.0-alpha.1` 11 条），只有 Cordis 关联服务键改名触及本插件用到的面：`remote.<namespace>` 改为 `remote:<namespace>`，即 `remote.settings` 现在是 `remote:settings`。插件改为优先注入并解析 `remote:settings`，同时保留 `remote.settings` 作为旧版 DSH 的回退；0.4.0-alpha.1 仍会静默把点号写法归一化，但插件不再依赖这层临时兼容。其余条目都在宿主侧的 agent、压缩、凭据、CUA、forge、会话/持久化、SSH、子代理、工作区、定时任务、job 与辅助模型。直接消费的包中，`dsh-settings` 与 `dsh-client-ui-react` 只有 locale 文件不同；`dsh-api-remotes` 的 `settings/describe`、`settings/mutate` 逐字节相同，`session/prompt`、`session/updateQueue` 只有源码行号元数据不同；`dsh-api-session-controller` 仍是 `prompt(content, mode, signal?, requestId?)`、`binding()` 与 `scope()`，五态输入阶段未变；`dsh-client-ui-conversation` 仍保留 `conversation.input.dock` 槽位（list、session、InputZone owner）；`dsh-client-ui-settings` 仍是 `configForms.get(...)` 与 `getSnapshot` / `subscribe` / `mutate`；`dsh-client-connection` 仍是 `state.getSnapshot()`（`connected` / `connecting` / `disconnected`）与 `connection/reset`。

engine 与 settings peer 范围为每个 DSH 线一段、每段带预发布比较符：`… || >=0.3.0-0 <0.4.0 || >=0.4.0-0 <0.4.0`。DSH 自己的门禁（`includePrerelease`）接纳 `0.1.7-alpha.2` 起、`0.4.0` 以下的所有版本，包括 `0.3.1` 与 `0.4.0` 的 alpha/RC 预发布；严格默认 node-semver 同样接纳每个已发布的线（所有 `0.3.0` RC、`0.3.0`、所有 `0.4.0` 预发布）。`0.4.0` 正式版、`0.4.1` 及以上被拒绝；`0.1.7-alpha.1` 及更早仍在支持范围之外。以后不再需要为每个 RC 发插件版本。

| 插件 | DSH | 说明 |
| --- | --- | --- |
| `0.1.0`–`0.1.1` | `0.1.2-rc.1` | |
| `0.1.2` | `0.1.5-rc.1` | |
| `0.1.3` | `0.1.5-rc.1` | 比 `0.1.7-alpha.2` 更旧的 DSH 用这一版 |
| `0.1.4` | `0.1.7-alpha.2` | |
| `0.1.5` | `0.1.7-rc.1` | |
| `0.1.6` | `0.1.7-rc.2` | |
| `0.1.7` | `0.2.0-rc.1` | 在 `0.2.0-rc.2` 上会被 DSH 跳过，请升级到 `0.1.8`+ |
| `0.1.8` | `0.2.0-rc.2` | |
| `0.1.9` | `0.2.1-alpha.1` | |
| `0.1.10`–`0.1.12` | `0.2.1-alpha.3` | |
| `0.1.13` | `0.2.1-alpha.4` | |
| `0.1.14` | `0.2.1-alpha.5` | |
| `0.1.15` | `0.2.1-rc.2` | |
| `0.1.16` | `0.2.1-rc.3` | |
| `0.1.17` | `0.2.1-rc.4` | |
| `0.1.18` | `0.2.2-alpha.2` | 适配新增的 `sending` 输入阶段 |
| `0.1.19` | `0.2.2-alpha.3` / `0.2.1-rc.5` | 更新兼容声明与发布检查 |
| `0.1.20` | `0.2.2-rc.1` | 开发依赖对齐 Cordis 4.1 / Schemastery 3.19 |
| `0.1.21` | `0.2.2-rc.3` | 同时检查了 `0.2.2-rc.2`；settings 开发依赖为 `0.2.2-rc.3` |
| `0.1.22` | `0.2.2-rc.4` | settings 开发依赖为 `0.2.2-rc.4` |
| `0.1.23` | `0.2.2-rc.5` | settings 开发依赖为 `0.2.2-rc.5` |
| `0.1.24` | `0.2.3-alpha.2` | 开发依赖对齐 Cordis 4.2 / Schemastery 3.20；DSH 的 Node.js 下限提高到 24.22.3+ / 26.13.1+ |
| `0.1.25` | `0.2.3-alpha.3` | React 19 客户端运行时；开发依赖对齐 Cordis `4.2.0-alpha.2` / Schemastery `3.20.0-alpha.2` / settings `0.2.3-alpha.3`；产品代码零变化 |
| `0.1.26` | `0.2.3-alpha.4` | 开发依赖对齐 Cordis `4.2.0-alpha.3` / Schemastery `3.20.0-alpha.3` / settings `0.2.3-alpha.4`；产品代码零变化 |
| `0.1.27` | `0.3.0-alpha.1` | 开发依赖对齐 Cordis `4.2.0-alpha.4` / Schemastery `3.20.0-alpha.4` / settings `0.3.0-alpha.1`；产品代码零变化 |
| `0.1.28` | `0.3.0-rc.1` | 框架依赖转为正式版，开发依赖对齐 Cordis `4.2.0` / Schemastery `3.20.0` / settings `0.3.0-rc.1`；产品代码零变化 |
| `0.1.29` | `0.3.0-rc.2` | 当时 DSH 的 npm `latest` 与 `next`；settings 开发依赖为 `0.3.0-rc.2`；产品代码零变化 |
| `0.1.30` | `0.3.0-rc.4` | 当时 DSH 的 npm `latest` 与 `next`；兼容声明为 `0.3.1` 以下所有 DSH 版本的范围；框架开发依赖对齐 Cordis `4.2.1` / Schemastery `3.20.1` / loader / include / group `1.2.1`，settings `0.3.0-rc.4`；产品代码零变化 |
| **`0.1.31`** | **`0.4.0-alpha.1`** | 当前发布；兼容声明为 `0.4.0` 以下所有 DSH 版本的范围（自 `0.1.7-alpha.2`，含 `0.4.0` 预发布）；`remote:settings` 服务键并保留点号回退；框架开发依赖对齐 Cordis `4.2.2-alpha.3` / Schemastery `3.20.2-alpha.3` / loader / include / group `1.2.2-alpha.3`，settings `0.4.0-alpha.1` |

本次检查覆盖官方包接口、类型检查、单元/UI 测试与构建产物——客户端半部在 React `19.3.1` 下加载，require 表对任何多余模块直接报错；宿主半部在 `0.4.0-alpha.1` 的 settings API 上运行。用 DSH 自带的 `evaluatePluginCompatibility` 判定 `0.1.31` 在 `0.4.0-alpha.1` 上兼容；严格 node-semver 同样接纳所有 `0.3.0` RC、`0.3.0` 与每个 `0.4.0` 预发布，并拒绝 `0.4.0`、`0.4.1` 与 `0.5.0-alpha.1`。本次未完成真实浏览器交互验证：Host 上的 GUI 返回 HTTP 401。兼容性检查本身未修改 profile 配置或其他工作区插件。

从任何更早的 `0.1.x` 升级都无需迁移数据、无需改配置。比表中更新的 DSH 版本，在实测之前不会声明兼容；万一不兼容，请禁用或卸载插件，不要给 DSH 核心打补丁。

## 卸载

```sh
dsh plugin --profile web remove dsh-quick-replies
```

卸载不会删除回复库。要一并清掉，先在管理界面导出 JSON，再删掉 profile 的 `cordis.patch.yml` 中 `dsh-quick-replies` 条目的 `config`。

## 开发

```sh
pnpm install
pnpm run build
pnpm run test
```

`pnpm run test` 会跑 `tsc --noEmit` 和全部 vitest 项目：共享/Host 逻辑、客户端逻辑、jsdom UI 用例，以及一条按 DSH 方式加载 `lib/` 的构建产物用例。先 build 一次，产物用例才有东西可加载。

推送 `v*` 标签后，GitHub Actions 会跑版本与发版说明门禁、测试、打包，通过 npm 可信发布（OIDC，不需要 `NPM_TOKEN`）发布，并用 `docs/releases/<tag>.md` 创建 GitHub Release。

MIT，详见 [LICENSE](LICENSE)。
