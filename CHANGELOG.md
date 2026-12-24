# Changelog

## 0.1.31 — 2026-12-24

Verified DSH: `0.4.0-alpha.1` (installed runtime; npm `alpha`). npm `latest` remains `0.3.0-rc.4`; `next` is `0.3.0-rc.5`.

- **兼容范围上限扩为 `<0.4.0`，包含 `0.4.0` 的 alpha/RC 预发布。** engine 与 settings peer 改为 `>=0.1.7-alpha.2 <0.2.0-0 || >=0.2.0-0 <0.2.1-0 || >=0.2.1-0 <0.2.2-0 || >=0.2.2-0 <0.2.3-0 || >=0.2.3-0 <0.3.0-0 || >=0.3.0-0 <0.4.0 || >=0.4.0-0 <0.4.0`。DSH 门禁（`includePrerelease`）接纳自 `0.1.7-alpha.2`、`0.4.0` 以下的所有版本；严格默认 node-semver 同样接纳每个已发布的线（含 `0.3.0-rc.5`、`0.3.0`、`0.4.0-alpha.1` … RC）并拒绝 `0.4.0`、`0.4.1`、`0.5.0-alpha.1`；`0.1.7-alpha.1` 及更早仍在范围外。`0.4.0` 正式版及以上暂未声明。
- **修复真实的升级阻断：`0.1.30` 在 `0.4.0-alpha.1` 上被门禁整包跳过**（运行日志 `skipping profile bundle "dsh-quick-replies"`）。新的范围让 `0.4.0-alpha.1` 被接纳。
- **Cordis 关联服务键迁移：`remote.settings` → `remote:settings`。** DSH `0.4.0-alpha.1`（Cordis `4.2.2-alpha.3`）把关联服务键从点号改为冒号（指南 `cordis-associate-colon`）；旧的点号写法在本版只是被静默归一化，后续破坏性版本会移除。客户端现在优先 `ctx.inject(['remote:settings'], …)` 并用 `ctx.get('remote:settings')` 解析，`settingsRemoteOf` 先读 `remote:settings` 字面键；同时保留 `remote.settings` 注入与解析回退，让只认点号的旧版 DSH（≤ `0.3.0-rc.4`，Cordis `4.2.1`）继续工作。首次成功挂接后不再重复订阅。
- **升级指南逐条核对**：`v0.3.0-rc.3` 5 条、`v0.3.0-rc.4` 13 条、`v0.4.0-alpha.1` 11 条，共 29 条。唯一触及本插件用到的面的是关联服务键改名；`cordis-event-options` 不影响只传 `(name, listener)` 的 `ctx.on('connection/reset', …)`。其余条目都在宿主侧（agent 工厂/事件、压缩、凭据、CUA、forge/worktree、会话持久化与历史、SSH、子代理、工具注册表、工作区环境、定时任务、job 等）。
- **直接消费的官方包逐文件比对**：`dsh-settings` 与 `dsh-client-ui-react` 只有 locale 文件不同；`dsh-api-remotes` 的 `settings/describe`、`settings/mutate` 描述符逐字节相同，`session/prompt`、`session/updateQueue` 只有 `sourceLocation` 行号不同（schema 相同）；`dsh-api-session-controller` 仍是 `prompt(content, mode, signal?, requestId?)`、`binding()`、`scope()`，五态输入阶段（`plain`/`adjudicating`/`claimed`/`submitting`/`sending`）未变；`dsh-client-ui-conversation` 仍保留 `conversation.input.dock` 槽位（list / session / InputZone owner）；`dsh-client-ui-settings` 仍是 `configForms.get(...)` 的 `getSnapshot` / `subscribe` / `mutate`；`dsh-client-connection` 仍暴露 `state.getSnapshot()`（`connected` / `connecting` / `disconnected`）与 `connection/reset`。
- **框架线随宿主移动**：Cordis `~4.2.2-alpha.3`、Schemastery `~3.20.2-alpha.3`、loader / include / group `~1.2.2-alpha.3`，开发依赖已对齐（Cordis `4.2.2-alpha.3`、Schemastery `3.20.2-alpha.3`、include / group / loader `1.2.2-alpha.3`、settings `0.4.0-alpha.1`）。peer 的 Cordis / Schemastery 增加 `~4.2.2-alpha.3` / `~3.20.2-alpha.3` 显式段：严格 semver 对预发布要求同 tuple 的比较符，旧范围对它们是 false。React 19.3.1 模块表与宿主 Node.js 下限（24.22.3+ 或 26.13.1+，不支持 Node 25）不变。
- **产物变化**：`lib/index.js`、`lib/index.d.ts` 与 `0.1.30` 逐字节相同；`lib/client.js`、`lib/client.js.map` 因服务键迁移而变化（本版有产品代码改动）。回复库、发送链路与折叠偏好无需迁移。
- **验证**：`pnpm run verify`（构建、类型检查、107 项测试、pack dry-run；新增 `remote:settings` 解析测试、构建产物注入顺序测试、`<0.4.0` 范围/严格 semver 与框架对齐测试）；用 DSH 自带的 `evaluatePluginCompatibility` 判定 `0.1.31` 在 `0.4.0-alpha.1` 上为 COMPATIBLE（`0.1.30` 在同一运行时被 REJECTED）；未做真实浏览器点击验证；兼容性检查本身未修改 profile 配置或其他工作区插件。

This release widens the declared range to every DSH release below `0.4.0` from `0.1.7-alpha.2` onward — including the `0.3.0` line and every `0.4.0` pre-release — and fixes the real break: `0.1.30` was skipped as incompatible on the installed `0.4.0-alpha.1`. Cordis `4.2.2-alpha.3` renames associated service keys from `remote.settings` to `remote:settings` (guide `cordis-associate-colon`); the previous spelling is only silently normalized for now. The client now injects and resolves `remote:settings` first, reads it first in `settingsRemoteOf`, and keeps `remote.settings` as the fallback that older DSH releases (Cordis `4.2.1`) need, attaching only once. Of the 29 upgrade-guide entries between `0.3.0-rc.4` and `0.4.0-alpha.1`, only that rename reaches a surface used here; the event-options change does not affect `ctx.on('connection/reset', listener)`. All directly consumed packages were compared: `dsh-settings` and `dsh-client-ui-react` differ only in a locale file; the `settings/describe` and `settings/mutate` descriptors are identical and `session/prompt` / `session/updateQueue` differ only in source-line metadata; the session controller keeps `prompt(content, mode, signal?, requestId?)`, `binding()`, `scope()` and the five input phases; the conversation package keeps `conversation.input.dock`; the settings client keeps `configForms.get(...)` with its snapshot/subscribe/mutate face; the connection package keeps `state.getSnapshot()` and `connection/reset`. Framework devDependencies move to Cordis `4.2.2-alpha.3`, Schemastery `3.20.2-alpha.3` and loader / include / group `1.2.2-alpha.3`, with explicit peer clauses for the new alpha lines. `lib/index.js` and `lib/index.d.ts` stay byte-identical to `0.1.30`; `lib/client.js` and its map change with the service-key migration. `pnpm run verify` passes 107 tests; DSH's own `evaluatePluginCompatibility` accepts `0.1.31` on `0.4.0-alpha.1` while rejecting `0.1.30` there.

## 0.1.30 — 2026-12-20

Verified DSH: `0.3.0-rc.4` (installed runtime; npm `latest` and `next`). npm `alpha` remains `0.3.0-alpha.1`.

- **兼容策略改为范围，不再逐 RC 枚举。** DSH engine 与 settings peer 改为每个次版本一段、每段带预发布比较符：`>=0.1.7-alpha.2 <0.2.0-0 || >=0.2.0-0 <0.2.1-0 || >=0.2.1-0 <0.2.2-0 || >=0.2.2-0 <0.2.3-0 || >=0.2.3-0 <0.3.0-0 || >=0.3.0-0 <0.3.1-0`。DSH 门禁（`includePrerelease`）与严格默认 node-semver **都**接纳 `0.3.1` 以下、自 `0.1.7-alpha.2` 起的每个版本——含所有 `0.3.0` RC（含未发布的 `0.3.0-rc.99`）与 `0.3.0` 正式版——并拒绝 `0.3.1-0`、`0.3.1`、`0.3.2`、`0.4.0`；`0.1.7-alpha.1` 及更早仍在范围外。以后官方再发新 RC 无需再发插件版本。
- 兼容矩阵新增 `0.3.0-rc.4`，保留全部历史条目；测试改用 `semver` 直接断言范围语义（DSH 门禁等价 `includePrerelease: true` 与严格默认两种判定）。
- `0.3.0-rc.2` → `0.3.0-rc.4` **没有**升级指南条目（安装包索引止于 `v0.3.0-rc.2`）。七个直接消费的官方包逐文件比对：六个只有 `package.json` 与随包 README 不同；`dsh-api-remotes` 的 `lib/client.js` 重新生成，remote 注册表由 170 条增至 172 条——新增 `userQuestions/holdTimeout`、`userQuestions/watchTimeout`，并改了 `userQuestions/answer`、`userQuestions/attachWait` 的描述。其余 remote 描述符逐字节相同，包括 `settings/describe`、`settings/mutate`、`session/prompt`、`session/updateQueue`。
- 框架线只升补丁版本：DSH 0.3.0-rc.4 依赖 Cordis `~4.2.1`、Schemastery `~3.20.1`、loader / include / group `~1.2.1`。开发依赖已对齐（Cordis `4.2.1`、Schemastery `3.20.1`、include / group / loader `1.2.1`、settings `0.3.0-rc.4`）；原有 peer 范围 `~4.2.0-alpha.1` / `~3.20.0-alpha.1` 本就覆盖这些补丁版，只有 settings 的 peer 字符串随 engine 范围更新。
- React 运行时与宿主 Node.js 下限不变：客户端模块表仍是 `react` / `react-dom` `^19.3.1`；宿主仍是 24.x 系列的 24.22.3+，或 26.13.1+（不支持 Node 25）。
- 产品代码零变化：`src/` 未改；重建的 `lib/index.js`、`lib/index.d.ts`、`lib/client.js`、`lib/client.js.map` 与 npm 上 `0.1.29` 的 tarball 逐字节相同。回复库、发送链路与折叠偏好无需迁移。
- 验证：`pnpm run verify`（构建、类型检查、105 项测试、pack dry-run）；用 DSH 自带的 `evaluatePluginCompatibility` 判定 `0.1.30` 在 `0.3.0-rc.4` 上为 COMPATIBLE，严格 semver 同样接纳 `0.3.0-rc.4` 与 `0.3.0`、拒绝 `0.3.1-0` / `0.3.1` / `0.4.0`；`dsh --profile web --dump-config` 在 `0.3.0-rc.4` 上退出码 0、stderr 为空，未拒绝任何 bundle，也不涉及本插件。GUI 未做真实页面点击验证；未修改 profile 配置或其他工作区插件。

This release replaces the per-RC enumeration with one prerelease-anchored clause per DSH minor line, so both DSH's gate (`includePrerelease`) and strict default node-semver accept every DSH release below `0.3.1` from `0.1.7-alpha.2` onward — including every `0.3.0` RC and `0.3.0` — and reject `0.3.1-0`, `0.3.1` and anything above. A new DSH RC no longer needs a new plugin release. Verified against the installed DSH `0.3.0-rc.4` (npm `latest` and `next`): there are no upgrade-guide entries between `0.3.0-rc.2` and `0.3.0-rc.4`. All seven directly consumed official packages were compared file by file: six differ only in `package.json` and their READMEs; `dsh-api-remotes` regenerates `lib/client.js`, growing its remote registry from 170 to 172 entries (two new `userQuestions` remotes plus description edits on two others), while every other remote descriptor — including `settings/describe`, `settings/mutate`, `session/prompt` and `session/updateQueue` — is byte-identical. The framework line moves by patch releases (Cordis `4.2.1`, Schemastery `3.20.1`, loader / include / group `1.2.1`) and the development dependencies follow; the existing peer ranges already accept them. Product artifacts are byte-identical to `0.1.29`, and no data migration is needed.

## 0.1.29 — 2026-12-14

Verified DSH: `0.3.0-rc.2` (installed runtime; npm `latest` and `next`). npm `alpha` remains `0.3.0-alpha.1`.

- 显式将 `0.3.0-rc.2` 加入 DSH engine、settings peer 与兼容矩阵。`0.1.28` 对这一版只是**宽松接纳**：门禁靠尾段 `>=0.2.0 <0.3.0` 的 `includePrerelease` 放行（`0.3.0-rc.2 < 0.3.0`），而 node-semver 默认规则是 **false**；显式加入后门禁与严格 semver **都**接纳，稳定版 `0.3.0` 与 `0.3.1` 实测仍被拒绝。DSH 的 npm `latest` 本次从 `0.2.2-rc.5` 升到 `0.3.0-rc.2`，README 与发版说明中的标签已同步。
- rc.1 → rc.2 只有 **1 条**升级指南：`cua-bundle-retired`——自动电脑操作从可选 bundle 改为内置的 `ui-cua.enabled` profile 设置，`@deepseek-ai/dsh-cua-bundle` 及其导出的 patch 退役。插件不挂载、不导入、不配置自动电脑操作，自己的 patch 只插入快捷回复行，因此不适用。
- 七个直接消费的官方包逐文件比对：`dsh-api-remotes`、`dsh-client-connection`、`dsh-client-ui-conversation`、`dsh-client-ui-settings`、`dsh-settings`、`dsh-client-ui-react`、`dsh-api-session-controller`。其中五个只有 `package.json`（版本号与相互依赖版本）与随包 README 不同；`dsh-client-ui-settings` 只改了一处关于设置持久化策略的源码注释；`dsh-api-session-controller` 只在 `projection-store.ts` 改了一处文档路径。编译产物 JS 与类型声明逐字节相同，只有内嵌改动注释的 source map 不同，发送链路与设置链路的契约全部未动。
- 框架线不变：DSH 0.3.0-rc.2 仍 peer Cordis `~4.2.0`、Schemastery `~3.20.0`、loader / include / group `~1.2.0`，开发依赖无需移动（Cordis `4.2.0`、Schemastery `3.20.0`、include / group / loader `1.2.0`），只有 settings 开发依赖与 peer 字符串随 engine 更新到 `0.3.0-rc.2`。
- React 运行时与宿主 Node.js 下限不变：客户端模块表仍是 `react` / `react-dom` `^19.3.1`；宿主仍是 24.x 系列的 24.22.3+，或 26.13.1+（不支持 Node 25）。
- 产品代码零变化：`src/` 未改；重建的 `lib/index.js`、`lib/index.d.ts`、`lib/client.js`、`lib/client.js.map` 与 npm 上 `0.1.28` 的 tarball 逐字节相同。回复库、发送链路与折叠偏好无需迁移。
- 验证：`pnpm run verify`（构建、类型检查、104 项测试、pack dry-run）；用 DSH 自带的 `evaluatePluginCompatibility` 判定 `0.1.29` 在 `0.3.0-rc.2` 上为 COMPATIBLE，严格 semver 同样接纳 `0.3.0-rc.2`、仍拒绝 `0.3.0` 与 `0.3.1`；`dsh --profile web --dump-config` 在 `0.3.0-rc.2` 上退出码 0，stderr 只点名**其他**被该版本拒绝的 bundle，不涉及本插件。GUI 未做真实页面点击验证；未修改其他工作区插件。

This release declares DSH `0.3.0-rc.2` support, which npm now serves as both `latest` and `next`. The previous manifest admitted rc.2 only loosely — the gate's `includePrerelease` let the `>=0.2.0 <0.3.0` tail pass it while default node-semver said false; the explicit entry makes both accept it, and stable `0.3.0` and `0.3.1` stay rejected. The single rc.1 → rc.2 guide retires the Computer use bundle in favour of the built-in `ui-cua.enabled` profile setting, which this plugin never mounts. All seven directly consumed packages were compared file by file: five differ only in `package.json` and their READMEs, `dsh-client-ui-settings` edits one comment about settings persistence, and `dsh-api-session-controller` edits one documentation path in `projection-store.ts`; their compiled JavaScript and declarations are byte-identical, so the send and settings surfaces did not move. The framework line stays at Cordis `4.2.0`, Schemastery `3.20.0` and loader / include / group `1.2.0`; only the settings peer string moved with the engine. Product artifacts are byte-identical to `0.1.28`, and no data migration is needed.

## 0.1.28 — 2026-12-12

Verified DSH: `0.3.0-rc.1` (installed runtime; npm `next`). npm `latest` remains `0.2.2-rc.5`; `alpha` remains `0.3.0-alpha.1`.

- 显式将 `0.3.0-rc.1` 加入 DSH engine、settings peer 与兼容矩阵。`0.1.27` 对这一版只是**宽松接纳**：门禁靠尾段 `>=0.2.0 <0.3.0` 的 `includePrerelease` 放行（`0.3.0-rc.1 < 0.3.0`），node-semver 默认规则是 **false**；显式加入后门禁与严格 semver **都**接纳，稳定版 `0.3.0` 与 `0.3.1` 实测仍被拒绝。
- alpha.1 → 0.3.0-rc.1 只有 **1 条**升级指南：`@deepseek-ai/dsh-client-ui-rewind` 被移除（bundle、`ctx.rewind` 服务、`rewind` Remote 与“从此处撤回重做”控件）。`src/`、`tests/`、`package.json`、`cordis.patch.yml` 与 `docs/` 中 `rewind` 零命中，web profile 的 bundles 也未选它，因此不适用。
- 七个直接消费的官方包（含向浏览器提供 React 模块表的 `dsh-client-ui-react`）逐文件 md5 比对：`dsh-api-remotes`、`dsh-client-connection`、`dsh-client-ui-conversation`、`dsh-client-ui-settings`、`dsh-settings`、`dsh-client-ui-react` 只有 `package.json` 不同（版本号与相互依赖版本）；`dsh-api-session-controller` 仅 `lib/typert.host.js` 变化——`RemoteErrorDetailsMap` 去掉 `'rewind/in-flight'` 一项，插件从不映射该错误码。`conversation.input.dock`、`prompt`、`binding`、`scope`、`settings` 的 describe / mutate 与 `document-updated` 全部未动。
- 框架线转为正式版：DSH 0.3.0-rc.1 peer Cordis `~4.2.0`、Schemastery `~3.20.0`、loader / include / group `~1.2.0`。开发依赖已对齐（Cordis `4.2.0`、Schemastery `3.20.0`、include / group / loader `1.2.0`、settings `0.3.0-rc.1`）。旧 peer 范围 `~4.2.0-alpha.1` / `~3.20.0-alpha.1` 本就覆盖正式版 `4.2.0` / `3.20.0`，因此只有 settings 的 peer 字符串随 engine 更新；旧的 `4.2.0-alpha.4` 等 alpha 仍被接纳。
- React 运行时与宿主 Node.js 下限不变：客户端模块表仍是 `react` / `react-dom` `^19.3.1`（`dsh-client-ui-react` 仅 `package.json` 变化）；宿主仍是 24.x 系列的 24.22.3+，或 26.13.1+（不支持 Node 25）。
- 产品代码零变化：`src/` 未改；重建的 `lib/index.js`、`lib/index.d.ts`、`lib/client.js`、`lib/client.js.map` 与 npm 上 `0.1.27` 的 tarball 逐字节相同。回复库、发送链路与折叠偏好无需迁移。
- 验证：`pnpm run verify`（构建、类型检查、104 项测试、pack dry-run）；用 DSH 自带的 `evaluatePluginCompatibility` 判定 `0.1.28` 在 `0.3.0-rc.1` 上为 COMPATIBLE，严格 semver 同样接纳 `0.3.0-rc.1`、仍拒绝 `0.3.0` 与 `0.3.1`；`dsh --profile web --dump-config` 在 `0.3.0-rc.1` 上退出码 0，stderr 一行只点名**其他** bundle（`dsh-cost-meter`）被该版本拒绝，不涉及本插件。GUI 返回 HTTP 401，未验证真实页面点击发送；未修改 profile 或其他工作区插件。

This release declares DSH `0.3.0-rc.1` support, which npm serves as `next`; `latest` stays `0.2.2-rc.5`. The previous manifest admitted rc.1 only loosely — the gate's `includePrerelease` let the `>=0.2.0 <0.3.0` tail pass it while default node-semver said false; the explicit entry makes both accept it, and stable `0.3.0` and `0.3.1` stay rejected. The single alpha.1 → rc.1 guide removes the experimental `@deepseek-ai/dsh-client-ui-rewind` bundle with its `ctx.rewind` service, `rewind` Remote and retract control, and nothing here ever names it. All seven directly consumed packages were compared file by file: six differ only in `package.json`, and `dsh-api-session-controller` only drops the `'rewind/in-flight'` entry from `RemoteErrorDetailsMap`. The framework line went stable (Cordis `4.2.0`, Schemastery `3.20.0`, loader / include / group `1.2.0`) and the development dependencies follow it, while the existing peer ranges already accept those releases. Product artifacts are byte-identical to `0.1.27`; no data migration is needed.

## 0.1.27 — 2026-12-12

Verified DSH: `0.3.0-alpha.1` (installed runtime; npm `alpha`). npm `latest` and `next` remain `0.2.2-rc.5`.

- 显式将 `0.3.0-alpha.1` 加入 DSH engine、settings peer 与兼容矩阵。`0.1.26` 对这一版只是**宽松接纳**——门禁靠尾段 `>=0.2.0 <0.3.0` 的 `includePrerelease` 放行（`0.3.0-alpha.1 < 0.3.0`），node-semver 默认规则是 **false**；显式加入后，门禁与严格 semver **都**接纳，稳定版 `0.3.0` 实测仍被拒绝。
- alpha.4 → 0.3.0-alpha.1 的 22 条指南逐条核对。唯一客户端面条目是 `ctx.sessionActivities` 改名为 `ctx.sessionPanelActivities`（`registerSource` → `register`）并移除内部面板 / 分栏组件属性类型：插件只注册 `conversation.input.dock`，不注入该服务、不导入这些类型，因此不适用。
- Session 状态迁入 `ctx.sessionData`、投影改为按被驱动事件发布并新增 `meta` / `error`、执行主机改名、agent 创建注册表、声明式 agent 配置移除、SSH bootstrap 设置、unrecorded Session 预设、Forge 与 CUA、pi-ai 1.9 目录、PTC 协议 6 等条目都在宿主侧或与本插件的 settings / 输入区槽位 / 发送链路无关。
- 六个直接消费的官方包逐文件比对：`dsh-settings` 只改一处文档注释；`dsh-client-ui-settings` 与 `dsh-client-connection` 只有 `package.json` 不同；`dsh-api-remotes` 声明未变；`dsh-api-session-controller` 的 `prompt` / `binding` / `scope` / `updateQueue` 契约未变（`SessionSnapshot.removed` 现在可被清回 `false`，插件不读该字段）；`dsh-client-ui-conversation` 的 `conversation.input.dock` 仍是 `list` / `session`（`InputZone` owner），输入阶段联合未变，仅新增编辑器 `focus()` 与排队面板 `appendToDraft()`。
- 框架依赖再跨一个 alpha：Cordis `~4.2.0-alpha.4`、Schemastery `~3.20.0-alpha.4`、loader / include / group `~1.2.0-alpha.4`，开发依赖已对齐（Cordis `4.2.0-alpha.4`、Schemastery `3.20.0-alpha.4`、include / group / loader `1.2.0-alpha.4`、settings `0.3.0-alpha.1`）。旧 peer 范围 `~4.2.0-alpha.1` / `~3.20.0-alpha.1` 本就覆盖 alpha.4 补丁，故仅 settings 的 peer 字符串随 engine 更新。
- React 运行时与宿主 Node.js 下限不变：客户端模块表仍是 `react` / `react-dom` `^19.3.1`，宿主仍是 24.22.3+ 或 26.13.1+（不支持 Node 25）。
- 产品代码零变化：`src/` 未改；重建的 `lib/index.js`、`lib/index.d.ts`、`lib/client.js` 与 `lib/client.js.map` 与 npm 上 `0.1.26` 的 tarball 逐字节相同。回复库、发送链路与折叠偏好无需迁移。
- 验证：`pnpm run verify`（构建、类型检查、104 项测试、pack dry-run）；DSH 自带 `evaluatePluginCompatibility` 判定 `0.1.27` 在 `0.3.0-alpha.1` 上为 COMPATIBLE，严格 semver 同样接纳 `0.3.0-alpha.1`、拒绝稳定版 `0.3.0`；`dsh --profile web --dump-config` 在 `0.3.0-alpha.1` 上退出码 0，stderr 两行只点名其他 bundle（`dshmarket`、`dsh-cost-meter`）被拒绝，不涉及本插件。GUI 返回 HTTP 401，未验证真实页面点击发送；未改 profile 或其他工作区插件。

This release declares DSH `0.3.0-alpha.1` support. The previous manifest admitted it only loosely — the gate's `includePrerelease` let the `>=0.2.0 <0.3.0` tail pass it while default node-semver said false; the explicit entry makes both rules accept it and stable `0.3.0` stays rejected. The only client-surface item among the 22 alpha.4 → alpha.1 guides renames `ctx.sessionActivities` to `ctx.sessionPanelActivities` and drops internal panel prop types; this plugin registers only `conversation.input.dock` and touches neither. Session state now lives in `ctx.sessionData`, projection changes publish per driven event with `meta` / `error`, and the execution-host, agent-creation, Forge, CUA and pi-ai items stay on the host side. Of the six consumed packages, `dsh-settings` changed one doc comment, the settings and connection clients differ only in `package.json`, `dsh-api-remotes` keeps its declarations, the session controller keeps `prompt` / `binding` / `scope` / `updateQueue` (only `SessionSnapshot.removed` may now clear), and the conversation package keeps the dock slot and input phases while adding an editor `focus()` and the queue dock's `appendToDraft()`. Framework development dependencies move to Cordis `4.2.0-alpha.4`, Schemastery `3.20.0-alpha.4`, loader/include/group `1.2.0-alpha.4` and settings `0.3.0-alpha.1`; React stays at `^19.3.1`. Product artifacts are byte-identical to `0.1.26`, and no data migration is needed.
## 0.1.26 — 2026-12-06

Verified DSH: `0.2.3-alpha.4` (installed runtime; npm `alpha`). npm `latest` and `next` remain `0.2.2-rc.5`.

- 显式将 `0.2.3-alpha.4` 加入 DSH engine、settings peer 与兼容矩阵。`0.1.25` 对 alpha.4 只是**宽松接纳**——门禁靠尾段 `>=0.2.0 <0.3.0` 的 `includePrerelease` 放行，node-semver 默认规则是 **false**；显式加入后，门禁与严格 semver **都**接纳，`0.3.0` 实测仍被拒绝。
- alpha.3 → alpha.4 的 26 条指南逐条核对。客户端面唯一相关条目是 `conversation.chat.node` 渲染器改由节点槽位提供 `usePresentation`（导出类型 `PresentationInjected` 移除）：插件只注册 `conversation.input.dock`，不注册 chat 节点渲染器，也不构造 `ChatNodeHookContext` / `ChatPresentationPolicy`，因此不适用。
- `ctx.emit()` 错误隔离与「分发中被移除的监听器不再执行」两条 Cordis 行为变化不影响本插件：`src/` 没有任何 `ctx.emit` 调用；唯一监听器是 `connection/reset` → 重载设置通道，不会被另一个监听器在同一次分发内注销。
- `conversation.session.panel.indicator` 槽位移除不影响本插件（未注册该槽位）。会话构造 / SessionStore / Session data 包迁移、models Remote、message-feedback 活会话要求、桌面文件操作迁移、LiveShare 插件方法、执行环境协议 1.0、目录选择器工厂、CUA 与 pi-ai 条目都在宿主侧或与本插件的 settings / 输入区槽位 / 发送链路无关。
- 六个直接消费的官方包 alpha.3 → alpha.4 逐文件比对：`dsh-settings` 与 `dsh-client-ui-settings` **只有 `package.json` 不同**；`dsh-api-remotes` 只多一条 `dsh-file-reference/remote` 的类型再导出；`dsh-api-session-controller` 移除 model-catalog / workspace-path 相关 Remote（迁到 models / workspace-files 命名空间）并把 `readAttachment` 的数据类型收紧为 `Uint8Array<ArrayBuffer>`，插件的 `prompt` / `binding` / `scope` / `updateQueue` 契约逐字未变；`dsh-client-connection` 新增 `followsBrowserNetwork` getter 与 `followBrowserNetwork` 恢复选项（纯新增），`connection.state` 与 `connection/reset` 未变；`dsh-client-ui-conversation` 新增可选的 `inheritedHistoryFolded` 快照字段与 `setInheritedHistoryFolded`（纯新增），`conversation.view` 只改注释，`conversation.input.dock`、`composer-blocks.storeFor`、`input.prompt` 类型未变。
- 框架依赖跟随宿主再跨一个 alpha：Cordis `~4.2.0-alpha.3`、Schemastery `~3.20.0-alpha.3`、loader / include / group `~1.2.0-alpha.3`，开发依赖已对齐（Cordis `4.2.0-alpha.3`、Schemastery `3.20.0-alpha.3`、include / group / loader `1.2.0-alpha.3`、settings `0.2.3-alpha.4`）。Cordis 这一跳只有文档注释与上述两条分发行为变化，类型签名未变；Schemastery 只有 `package.json` 不同。旧 peer 范围 `~4.2.0-alpha.1` / `~3.20.0-alpha.1` 本就覆盖 alpha.3 补丁，故仅 settings peer 字符串随 engine 更新。
- DSH 的 Node.js 下限不变：24.x 系列的 24.22.3+，或 26.13.1+（不支持 Node 25）。
- 产品代码零变化：`src/` 未改；重建的 `lib/index.js`、`lib/index.d.ts`、`lib/client.js` 与 `lib/client.js.map` 与 npm 上 `0.1.25` 的 tarball 逐字节相同。回复库、发送链路与折叠偏好无需迁移。
- 验证：`pnpm run verify`（构建、类型检查、104 项测试、pack dry-run）；DSH 自带 `evaluatePluginCompatibility` 判定 `0.1.26` 在 `0.2.3-alpha.4` 上 COMPATIBLE，严格 semver 同样通过、`0.3.0` 仍被拒绝；`dsh --profile web --dump-config` 在 `0.2.3-alpha.4` 上退出码 0、stderr 零行。GUI 返回 HTTP 401，未验证真实页面点击发送；未改 profile 或其他工作区插件。

This release declares DSH `0.2.3-alpha.4` support. On `0.1.25` that runtime was only loosely admitted — the gate let it through the `>=0.2.0 <0.3.0` tail under `includePrerelease`, while default node-semver said false; the explicit entry makes both rules accept it, and `0.3.0` stays rejected. The only client-surface item among the 26 alpha.3 → alpha.4 guides is that `conversation.chat.node` renderers now read `usePresentation` from the node slot; this plugin registers only `conversation.input.dock`, so it does not apply. The new `ctx.emit()` error isolation and the listener-removal rule for active dispatches leave the plugin untouched: it never calls `emit`, and its single `connection/reset` listener is never unregistered from another listener mid-dispatch. Of the six consumed packages, `dsh-settings` and `dsh-client-ui-settings` differ only in `package.json`; `dsh-api-remotes` only re-exports the file-reference Remote type; the session controller moved its model-catalog and workspace-path Remotes to other namespaces and widened `readAttachment` to `Uint8Array<ArrayBuffer>` while the `prompt` / `binding` / `scope` / `updateQueue` contracts the plugin uses are unchanged; the connection package adds `followsBrowserNetwork` and its recovery option additively; and the conversation package adds the optional `inheritedHistoryFolded` snapshot field and `setInheritedHistoryFolded`. Framework development dependencies move to Cordis `4.2.0-alpha.3`, Schemastery `3.20.0-alpha.3`, loader/include/group `1.2.0-alpha.3` and settings `0.2.3-alpha.4`; the existing peer ranges already covered the patch bump. Product artifacts are byte-identical to `0.1.25`, and no data migration is needed.

## 0.1.25 — 2026-11-29

Verified DSH: `0.2.3-alpha.3` (installed runtime; npm `alpha`). npm `latest` and `next` remain `0.2.2-rc.5`.

- 显式将 `0.2.3-alpha.3` 加入 DSH engine、settings peer 与兼容矩阵。`0.1.24` 对 alpha.3 只是**宽松接纳**——门禁靠尾段 `>=0.2.0 <0.3.0` 的 `includePrerelease` 放行，node-semver 默认规则是 **false**；显式加入后，门禁与严格 semver **都**接纳（`0.3.0` 实测仍被拒绝）。尾段对未实测的预发布仍会宽松放行，这与历史行为一致。
- **客户端运行时换成 React 19**（alpha.2 → alpha.3 指南条目）：DSH 的 Web / Desktop 模块表由 React 18.3 改为 **19.3.1**，官方包按 `@types/react` 19.3 编译，不再支持 React 18。插件一直把 `react` / `react-dom` 留给宿主模块表，所以不改运行时接线；开发依赖改为 `react` / `react-dom` `^19.3.1`、`@types/react` / `@types/react-dom` `~19.3`。代码只用 `useState` / `useEffect` / `useCallback` / `useSyncExternalStore` / `createPortal`，没有 React 19 移除的 `ReactDOM.render`、`findDOMNode`、`unmountComponentAtNode`、`react-dom/test-utils`、字符串 ref、legacy context 或函数组件 `defaultProps`/`propTypes`。`tsc` 在 19.3 类型下零错误；产物用例在 React 19.3.1 的 require 表下加载 `lib/client.js`，多要一个模块就失败。
- **新增标准 props 不适用**：每个 Slot 现在必带 `useTheme`，并有 `useMediaQuery`、`useMobile`、`useDocumentPortal`、`useDocumentViewport`。插件不读主题、不做媒体查询、不手工构造 `GlobalStandardProps`，因此没有私有主题源要删，也无需 `inject` `uiResponsive`。
- **list 槽位 item root 不影响布局**：`conversation.input.dock` 是 list 槽位，alpha.3 给每个胜出组件套 `[data-slot-item]`（`display: contents`）。插件 CSS 没有 `[data-slot]` 或槽位直接子元素选择器，宽度用 `calc()` 相对出参计算，UI 用例全绿。
- **三个 Client 包改为 `immediately` 动态插件包**（ui-slots / ui-primitives / ui-dockkit）：插件不从包根 import 它们；`dsh.client.inject` 的五个包在 alpha.3 中仍都是合法 Client 包，模块表依赖不变。
- **框架依赖再跨一个 alpha**：DSH 现在 peer Cordis `~4.2.0-alpha.2`、Schemastery `~3.20.0-alpha.2`、loader / include / group `~1.2.0-alpha.2`。开发依赖对齐到这些版本（settings `0.2.3-alpha.3`）。旧 peer `~4.2.0-alpha.1` / `~3.20.0-alpha.1` 本就覆盖 alpha.2 补丁，故仅 settings peer 字符串随 engine 更新。
- **其余指南条目不适用**：`apply_patch` 默认值、bundle 行包选择、Conversation View focus kind、Host inspect provider 迁移、CUA（macOS `show()`、Windows 部分树 / 应用授权）、Desktop 更新渠道、Factory / hoc DOM 根、Forge 面板签名、通用设置分组槽位、headless 恢复、无效工具参数错误码、office 工具改名、会话面板角标、菜单按钮 `className` 移除、SQLite 事件行、time-context 外框、工具注册表根、语音输入云识别默认值、workspace-changes 3 秒超时。
- **产品代码零变化**：`src/` 未改；在 React 19 类型下重建的 `lib/index.js`、`lib/index.d.ts`、`lib/client.js` 与 npm 上 `0.1.24` 的 tarball 逐字节相同。回复库、发送链路与折叠偏好无需迁移。
- **验证**：`pnpm run verify`（构建、类型检查、103 项测试、pack dry-run）；DSH 自带 `evaluatePluginCompatibility` 判定 `0.1.25` 在 `0.2.3-alpha.3` 上 COMPATIBLE，严格 semver 通过、`0.3.0` 仍被拒绝；`dsh --profile web --dump-config` 在 `0.2.3-alpha.3` 上退出码 0、stderr 零行。GUI 返回 HTTP 401，未验证真实页面点击发送；未改 profile 或其他工作区插件。

This release declares DSH `0.2.3-alpha.3` support. The previous manifest admitted it only loosely through the `>=0.2.0 <0.3.0` tail under prerelease matching, while default node-semver said false; the explicit entry makes both rules accept it and `0.3.0` stays rejected. DSH's Web and Desktop clients now run client plugins on React **19.3.1**, so the development dependencies moved to `react`/`react-dom` `^19.3.1` and `@types/react`/`@types/react-dom` `~19.3`; the plugin keeps React external, uses no API that React 19 removed, and typechecks and loads its built client bundle under the new runtime. The new required `useTheme` and responsive/document standard props are untouched because the plugin reads neither. List-slot item roots (`display: contents`) and the three newly dynamic Client packages leave its CSS and module-table dependencies unchanged. Framework development dependencies align with Cordis `4.2.0-alpha.2`, Schemastery `3.20.0-alpha.2`, loader/include/group `1.2.0-alpha.2` and settings `0.2.3-alpha.3`; the existing peer ranges already covered the alpha.2 patch bump. Product artifacts are byte-identical to `0.1.24`, and no data migration is needed.

## 0.1.24 — 2026-11-23

Verified DSH: `0.2.3-alpha.2` (installed runtime; npm `alpha`). npm `latest` and `next` remain `0.2.2-rc.5`.

- 显式将 `0.2.3-alpha.2` 加入 DSH engine、settings peer 与兼容矩阵；门禁与严格 semver 均接纳，`0.3.0` 仍被拒绝。这是跨小版本线的第一版：DSH 从 `0.2.2-rc.5` 直接升到 `0.2.3-alpha.2`。
- **宿主 Node.js 下限提高**（rc.5 → alpha.1 的指南条目）：DSH 现在要求 **Node.js 24.x 系列中的 24.22.3+，或 26.13.1+**（不支持 Node 25）。本机已换成 Node v26.13.1。README 中英文的宿主要求已同步改写；插件自身 `engines.node` 仍是 `>=20`。
- **框架依赖跨小版本**：DSH 的 `@deepseek-ai/dsh-settings` 现在 peer `cordis ~4.2.0-alpha.1`、`schemastery ~3.20.0-alpha.1`。开发依赖对齐 Cordis `4.2.0-alpha.1`、Schemastery `3.20.0-alpha.1`、include / group / loader `1.2.0-alpha.1`，并在 peer 范围中追加 `~4.2.0-alpha.1` 与 `~3.20.0-alpha.1`（保留旧的 `^4.0.4` / `~4.0.6-alpha.1` 与 `^3.18.4` / `~3.18.6-alpha.1`，旧 DSH 仍可用）。
  - Cordis 4.2 的破坏性改动是 `ctx.root` 改为 `ctx[Context.root]`（symbol）、Service 的 intercept config 改名为 metadata（`Service.config` → `Service.metadata`、`resolveConfig` → `resolveIntercept`）。本插件没有使用其中任何一个；`ctx.inject`、`ctx.effect`、`ctx.get`、`ctx.on`、`ctx.fiber` 签名未变，类型检查在 4.2 下通过。
  - Schemastery 3.20.0-alpha.1 与 3.19.0 只有 `package.json` 不同，`volatile()` 语义未变。
- rc.5 → alpha.2 的其余 13 条指南均不适用：`ctx.sessionQuery.inspectSession` 移除（插件未用）、系统提示章节、压缩摘要、CUA、worktree 归档、list_agents 返回结构、office 技能合并、个性化推荐 bundle 退役、图片字节上限、PTC 默认 REPL、SDK prompt 时区、Action 卡片等，都与本插件的 settings / 槽位 / 发送链路无关。
- 六个直接消费的官方包 rc.5 → alpha.2 变化较多（`dsh-api-session-controller` 62 项、`dsh-client-ui-conversation` 113 项、`dsh-client-connection` 大幅重构浏览器认证为可插拔 `ConnectionAuthentication`），但逐项核对插件消费面全部完好：`settings.configure`、`configForms.get`、`remote.settings` describe/mutate 与 `settings/document-updated`、`sessions.binding/scope`、`prompt` 的 queue/steer 与所用快照字段、五态输入阶段、`composer-blocks.storeFor`、`conversation.input.dock`（list / session / `InputZone`）、`input.for`、`connection.state` 与 `connection/reset` 均未变。`contract/session.d.ts` 仅改了一处 import 路径。
- 产品代码零变化：`src/` 未改，构建出的 `lib/index.js`、`lib/index.d.ts`、`lib/client.js` 与 npm 上 `0.1.23` 的 tarball 逐字节相同；回复库、发送链路与折叠偏好无需迁移。
- 验证覆盖 `pnpm run verify`（构建、类型检查、101 项测试、pack dry-run）；`dsh --profile web --dump-config` 在 `0.2.3-alpha.2` 上退出码 0、stderr 零行，插件行在合成树中。GUI 返回 HTTP 401，未验证真实页面点击发送；未改 profile 或其他工作区插件。

This release declares DSH `0.2.3-alpha.2` support — the first release on the 0.2.3 line, jumped straight from `0.2.2-rc.5`. The host's Node.js floor moved to **24.22.3+ in the 24.x line, or 26.13.1+** (Node 25 is unsupported), and DSH now pegs Cordis `~4.2.0-alpha.1` and Schemastery `~3.20.0-alpha.1`; the development dependencies were aligned and both peer ranges extended while keeping the old ones. Cordis 4.2's breaking changes (`ctx.root` became a symbol, Service intercept config became metadata) are not used here, and `ctx.inject`/`ctx.effect`/`ctx.get`/`ctx.on`/`ctx.fiber` keep their signatures — typecheck passes. Schemastery only changed its manifest, so `volatile()` is untouched. The six consumed packages changed a lot in this window (session-controller 62 files, conversation 113, connection reworked browser auth into a pluggable `ConnectionAuthentication`), but every consumed interface is intact. Product artifacts are byte-identical to `0.1.23`; no data migration is needed.

## 0.1.23 — 2026-11-21

Verified DSH: `0.2.2-rc.5` (installed runtime; npm now serves it on **both** `latest` and `next`). `alpha` remains `0.2.2-alpha.3`.

- 显式将 `0.2.2-rc.5` 加入 DSH engine、settings peer 与兼容矩阵。与上一版同样的原因：`0.1.22` 对 rc.5 只是**宽松接纳**，门禁靠尾段 `>=0.2.0 <0.3.0` 的 `includePrerelease` 放行，node-semver 默认规则是 **false**；显式加入后两种规则**都**通过（`0.3.0` 实测仍 REJECTED）。
- rc.4 → rc.5 唯一一条升级指南是组合层变更：交付的基础组合不再固定 `web.searchProvider`，改由 `dsh-web` 按模型提供方路由（DeepSeek 模型走旧版 Messages 搜索，其他走 DeepSeek Search API）。这与本插件无关：插件不读写 `web.searchProvider`、不发网页搜索请求、不产生 `web/deepseek-search-llm-request` 事件。本机 `web` profile 也显式设了 `searchProvider: ddg`，不受新默认值影响。
- 六个直接消费的官方包 rc.4 → rc.5 实质上仍是版本更新：五个包只有 `package.json` 不同；`dsh-api-remotes` 另有 `lib/client.js` 与 `.map` 变化，但两版字节长度完全相同（1161099 字节），**差异只有 2 个字节**，位于内联 sourcemap 元数据（`"line":152` → `"line":174`），运行代码与类型声明未变。
- 产品代码零变化：重新构建的 `lib/index.js`、`lib/index.d.ts`、`lib/client.js` 与 npm 上 `0.1.22` 的 tarball 逐字节相同；回复库、发送链路与折叠偏好无需迁移。
- 开发依赖 settings 对齐 `0.2.2-rc.5`；Cordis `4.1.0`、Schemastery `3.19.0`、include / group `1.1.0` 不变。DSH 的 Node.js 下限仍是 **24.9.0+**。
- 文档同步：npm 已把 `0.2.2-rc.5` 同时设为 `latest` 与 `next`，两份 README 的 dist-tag 标注随之改写（此前标记为 `latest` 的 `0.2.2-rc.1` 去掉了标注）。
- 验证覆盖 `pnpm run verify`（构建、类型检查、101 项测试、pack dry-run）；`dsh --profile web --dump-config` 在 `0.2.2-rc.5` 上退出码 0、stderr 零行，插件行在合成树中。GUI 返回 HTTP 401，未验证真实页面点击发送；未改 profile 或其他工作区插件。

This release declares DSH `0.2.2-rc.5` support, which npm now serves on both `latest` and `next`. As with 0.1.22, the previous manifest admitted rc.5 only loosely — the gate passed it through the `>=0.2.0 <0.3.0` tail under prerelease matching while strict node-semver said false; the explicit entry makes both rules accept it and `0.3.0` stays rejected. The only rc.4 → rc.5 guide covers a composition-level `web.searchProvider` default, which this plugin never reads or produces. The six consumed packages are effectively version bumps: five differ only in `package.json`, and `dsh-api-remotes` differs by two bytes inside an inline sourcemap blob. Product artifacts are byte-identical to `0.1.22`; no data migration is needed.

## 0.1.22 — 2026-11-18

Verified DSH: `0.2.2-rc.4` (installed runtime and npm `next`). npm `latest` is still `0.2.2-rc.1`; `alpha` remains `0.2.2-alpha.3`.

- 显式将 `0.2.2-rc.4` 加入 DSH engine、settings peer 与兼容矩阵。此前 `0.1.21` 的 manifest 对 rc.4 只是**宽松接纳**：门禁靠尾段 `>=0.2.0 <0.3.0` 的 `includePrerelease` 放行，node-semver 默认规则是 **false**；显式加入后两种规则**都**接纳（`0.3.0` 实测仍 REJECTED）。
- rc.3 → rc.4 唯一一条升级指南是 LLM 层变更：DeepSeek 流式内容拒答的错误码从 `MALFORMED_RESPONSE` 改为 `CONTENT_REFUSED`（落在 `@deepseek-ai/dsh-llm`）。本插件不消费 LLM 错误码，`src/` 里也没有 `@deepseek-ai/dsh-llm` 导入；插件自己的 `Refusal` 是 `src/client/send/faces.ts` 中定义的本地类型（`no-session`、`session-blank` 等），与拒答码无关。无需迁移。
- 六个直接消费的官方包 rc.3 → rc.4 **逐文件比对只有 `package.json` 不同**：运行代码、类型声明、文档全部逐字节相同，且仅 `package.json` 内的版本号与相互依赖版本号变化。`dsh-client-ui-conversation` 的槽位契约、`dsh-settings` 的 `configure`、`configForms`、`remote.settings`、`sessions.binding/scope`、`prompt`、五态输入阶段、`composer-blocks.storeFor`、`connection.state` 全部未动。
- 产品代码零变化：重新构建的 `lib/index.js`、`lib/index.d.ts`、`lib/client.js` 与 npm 上 `0.1.21` 的 tarball 逐字节相同；回复库、发送链路与折叠偏好无需迁移。
- 开发依赖 settings 对齐 `0.2.2-rc.4`；Cordis `4.1.0`、Schemastery `3.19.0`、include / group `1.1.0` 不变。DSH 的 Node.js 下限仍是 **24.9.0+**。
- 验证覆盖 `pnpm run verify`（构建、类型检查、101 项测试、pack dry-run）；`dsh --profile web --dump-config` 在 `0.2.2-rc.4` 上退出码 0、stderr 零行，插件行在合成树中。GUI 返回 HTTP 401，未验证真实页面点击发送；未改 profile 或其他工作区插件。

This release declares DSH `0.2.2-rc.4` support. On `0.1.21` that runtime was only loosely admitted — the gate let it through via the `>=0.2.0 <0.3.0` tail under `includePrerelease`, while strict node-semver said false; the explicit entry makes both rules accept it, and `0.3.0` stays rejected. The only rc.3 → rc.4 upgrade guide is an LLM change (DeepSeek content-refusal code `MALFORMED_RESPONSE` → `CONTENT_REFUSED`), which this plugin never consumes. The six directly consumed official packages differ only in `package.json`; product artifacts are byte-identical to `0.1.21` and no data migration is needed.

## 0.1.21 — 2026-11-14

Verified DSH: `0.2.2-rc.3` (installed runtime and npm `next`, also `0.2.2-rc.2`). npm `latest` moved to `0.2.2-rc.1`; `alpha` remains `0.2.2-alpha.3`.

- 显式将 `0.2.2-rc.2` 与 `0.2.2-rc.3` 加入 DSH engine、settings peer 与兼容矩阵，保留已有支持范围；DSH 自带兼容门禁与严格 semver 均接纳这两版，`0.3.0` 仍被拒绝。
- rc.1 → rc.2 官方包改动较多，但都不落在本插件消费的接口上：客户端 bundle 改为压缩发布并附带 sourcemap 与 `src/`；契约增量包括 `insertQuote` 的可选 summary、空提示续跑（`allowEmpty` / `retry`）、`conversation.hero.frame` 槽位、composer `occurrence`、历史分页状态字段，以及移除插件从未使用的 `subagent.parentAvailable`。
- 逐项核对本插件使用的接口，全部未变：`settings.configure`、`configForms.get`、`remote.settings` 的 describe/mutate 与 `settings/document-updated`、`sessions.binding/scope`、`prompt` 的 queue/steer 与所用 `SessionSnapshot` 字段、五态输入阶段、`composer-blocks.storeFor`、`conversation.input.dock`（list / session / `InputZone`）、`connection.state` 与 `connection/reset`。
- rc.2 → rc.3 订阅面几乎无变化：六个包仅 `package.json` 版本不同，另有 `dsh-api-session-controller/lib/typert.host.js` 的 `RemoteErrorDetailsMap` 新增一个错误码，仍是纯增量。
- 产品代码零变化：`lib/index.js`、`lib/index.d.ts`、`lib/client.js` 与 npm 上 `0.1.20` 的 tarball 逐字节相同；回复库、发送链路与折叠偏好无需迁移。
- 开发依赖对齐 settings `0.2.2-rc.3`；Cordis `4.1.0`、Schemastery `3.19.0`、include / group `1.1.0` 不变。
- 验证覆盖 `pnpm run verify`（构建、类型检查、101 项测试、pack dry-run）；`dsh --profile web --dump-config` 在 `0.2.2-rc.3` 上退出码 0、stderr 零行，插件行在合成树中。GUI 返回 HTTP 401，未验证真实页面点击发送；未改 profile 或其他工作区插件。

This release declares DSH `0.2.2-rc.3` support (and checks `0.2.2-rc.2`). The rc.1 → rc.2 changes are additive contract and packaging work — minified client bundles with sourcemaps and `src/`, quote summaries, empty-prompt continuation, a hero frame slot, composer occurrences and history paging status — none of which touch the surfaces this plugin consumes. rc.2 → rc.3 differs only in package versions plus one added remote error code. Product artifacts are byte-identical to `0.1.20`; no data migration is needed.

## 0.1.20 — 2026-11-04

Verified DSH: `0.2.2-rc.1` (installed runtime and npm `next`). npm `latest` remains `0.2.1-rc.5`; `alpha` remains `0.2.2-alpha.3`.

- 显式将 `0.2.2-rc.1` 加入 DSH engine、settings peer 与兼容矩阵，保留已有支持范围；严格 semver 与 DSH 门禁均通过，`0.3.0` 仍被拒绝。
- 六个直接使用的官方包从 alpha.3 到 rc.1 仅 `package.json` 变化，运行代码、声明与文档逐字节相同；无需修改产品代码或迁移数据。
- 开发依赖对齐 settings `0.2.2-rc.1`、Cordis `4.1.0`、Schemastery `3.19.0`、include / group `1.1.0`。既有 Cordis / Schemastery peer 范围已覆盖新版。
- 同步中英文 README、双语 Release 及 npm manifest；修正 README 开发命令为先构建再测试，并增加一致性断言。
- 验证覆盖类型、单元/UI 与构建产物；GUI 返回 HTTP 401，Client Inspect 未暴露输入槽位，未验证真实页面发送。不改 profile 或其他工作区插件。

This release declares DSH `0.2.2-rc.1` support and aligns development dependencies. The six consumed official packages differ from alpha.3 only in package metadata; product code and stored data are unchanged. Bilingual documentation and release checks are synchronized, including build-before-test README commands. Live browser sending remains unverified.

## 0.1.19 — 2026-11-03

Verified DSH: `0.2.2-alpha.3` (npm `alpha`, installed runtime) and `0.2.1-rc.5` (`latest` / `next`).

- 显式同步 DSH engine、settings peer 与兼容矩阵，保留已有支持范围；产品代码无变化，无需迁移回复库或修改配置。
- 对照六个直接使用的官方包：rc.4 → rc.5 仅包元数据变化；alpha.2 → alpha.3 保留本插件使用的 prompt、binding/scope、输入阶段、dock、configForms 和 settings 接口。
- 开发依赖对齐 settings `0.2.2-alpha.3`、Cordis `4.0.6-alpha.2`、Schemastery `3.18.6-alpha.2`；显式补齐 include / group 开发期 peer 依赖，消除旧锁文件的 peer 不匹配。
- CI、Release 和 verify 先构建再测试，防止干净环境跳过构建产物测试；新增 3 项发布版本、双语文档和流程一致性测试。
- 同步中英文 README 与双语 Release；澄清当前 DSH 要求 Node.js 24.9.0+，不能仅按插件自身 Node.js 20 下限安装宿主。
- 验证覆盖官方包接口、类型检查、单元/UI 测试和构建产物；GUI 返回 HTTP 401，Client Inspect 未暴露 dock，因此不宣称真实浏览器端到端通过。未修改 profile 或其他工作区插件。

This compatibility patch updates metadata and development dependencies without changing product behavior. CI, Release and local verification build before testing, with three new release-consistency tests. Both READMEs and bilingual release notes are synchronized. Live browser interaction remains unverified; no profile or other workspace plugin was modified.

## 0.1.18 — 2026-10-28

Verified DeepSeek Harness: `0.2.2-alpha.2`（npm dist-tag `alpha`；`latest` 仍是 `0.2.1-rc.2`，`next` 是 `0.2.1-rc.4`），同时保持对 `0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.1-alpha.1`、`0.2.0-rc.2`、`0.2.0-rc.1` 与整条 `0.1.7` 线的兼容声明。

**本版是自 `0.1.12` 以来第一次有产品代码变化：适配 DSH 0.2.2 新增的 `sending` 输入阶段。回复库、发送链路、折叠偏好均无需迁移。**

- **新增 `sending` 输入阶段**：`InputState.phase` 从四态扩展为 `'plain' | 'adjudicating' | 'claimed' | 'submitting' | 'sending'`（`contract/input.d.ts`；普通消息正在等待 Host 接收时，编辑器与附件只读）。`0.1.17` 的 `inputPhaseOf` 只认识四个旧取值，会把 `sending` 归入「阶段不可观测」而**放行**发送；本版把 `sending` 纳入 `InputPhase` 与阶段映射，命中时按 `input-busy` 拒绝，与其余忙碌阶段一致。`tests/client-logic/send.spec.ts` 增加 `input-sending` 用例。
- **门禁放行，但此前仍只靠宽松规则**：用 DSH 自带的 `evaluatePluginCompatibility` 实测，`0.1.17` 的 manifest 对 `0.2.2-alpha.2` 是 ADMITTED，靠的是尾段 `>=0.2.0 <0.3.0` 在门禁的 `includePrerelease` 下接纳预发布；换成 node-semver 默认规则则是 **false**。把 `0.2.2-alpha.2` 显式加入 `dsh.engines.dsh` 与 peer `@deepseek-ai/dsh-settings` 两处范围后，它在两种规则下**都**接纳（实测 strict 也变 true）。`0.3.0` 仍在大门外（实测 REJECTED）。
- **rc.4 → alpha.2 逐包核对，本插件消费的接口全部完好**（六个直接消费的官方包）：
  - `dsh-client-ui-settings`：只有 `package.json` 与新增的六个 locale 文件不同，库代码与类型声明逐字节相同 → `ctx.configForms.get(entryId)` 未动。
  - `dsh-settings`：库代码只有一行差异，`plainConfig(entry.fiber.config)` → `plainConfig(entry.fiber.effectiveConfig)`（Cordis 新增 `effectiveConfig` getter 的配套改动）；`settings.configure(presentation, owner)`、`describe`、`mutate` 的签名与语义未动。
  - `dsh-api-remotes`：前向事件表新增 `llm/models-updated`、`plugin-manager/update-state` 两条；`settings/document-updated` 仍在（`mode: "emit"`，宿主 `lib/index.js` 中也在），客户端类型只增不减。
  - `dsh-client-connection`：`lib/types/client/index.d.ts` 只新增可选的 `resolveAsset?(reference)`（worker 隧道的资源解析，served web app 里不存在）→ `connection.state`、`connection/reset` 未动。
  - `dsh-api-session-controller`：变化较多（新增 `types/history/`、投影摘要类型、prompt echo 的 `onAccept` 与「Host 接收后才发布 echo」的文档），但 `sessions.binding(id)`、`sessions.scope(id)`、`SessionBinding`、`prompt(content, mode, signal?, requestId?)` 的签名逐字未变；本插件读取的 `SessionSnapshot` 字段 `running`/`blank`/`openState`/`openError`/`removed`/`subagent` 全部仍在。
  - `dsh-client-ui-conversation`：变化最多（quote/text-interaction、`insertQuote`、`DraftQuote`、`sending` 阶段），但本插件注册的 `conversation.input.dock`（`kind: 'list'`、`scope: 'session'`、`owner: InputZone`）、`InputZone { session, input }`、`input.for(actx)` 与 `composer-blocks` 的 `storeFor(sessionId)` 逐字未动。`src/` 对 `insertQuote`、`DraftQuote`、`text-interaction` 的引用为 0 处。
- **类型面钉到 `0.2.2-alpha.2`**：`devDependencies` 的 `@deepseek-ai/dsh-settings` 从 `0.2.1-rc.4` 改为 `0.2.2-alpha.2`；该运行时用 Cordis `4.0.6-alpha.1` 与 Schemastery `3.18.6-alpha.1`，故同时把两者的开发依赖钉到 `~4.0.6-alpha.1`、`~3.18.6-alpha.1`，peer 范围放宽为 `^4.0.4 || ~4.0.6-alpha.1`、`^3.18.4 || ~3.18.6-alpha.1`（Schemastery 两版只有 manifest 差异）。98 项测试全部通过。
- **真实 profile 端到端**：`dsh --profile web --dump-config` 在 `0.2.2-alpha.2` 上退出码 0、**stderr 零行**，`dsh-quick-replies` 行在合成树里。
- **文档同步**：两份 README 的顶部支持声明、兼容段与兼容表各加一行 `0.1.18`（中英文一致）；`docs/releases/v0.1.18.md` 按现行双语版式写。

## 0.1.17 — 2026-10-27

Verified DeepSeek Harness: `0.2.1-rc.4`（npm dist-tag `next`；`latest` 仍是 `0.2.1-rc.2`，`alpha` 停在 `0.2.1-alpha.5`），同时保持对 `0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.1-alpha.1`、`0.2.0-rc.2`、`0.2.0-rc.1` 与整条 `0.1.7` 线的兼容声明。

- **门禁放行，但此前只靠宽松规则**：用 DSH 自带的 `evaluatePluginCompatibility` 实测，`0.1.16` 的 manifest 对 `0.2.1-rc.4` 是 ADMITTED，靠的是尾段 `>=0.2.0 <0.3.0` 在门禁的 `includePrerelease` 下接纳排序高于 `0.2.0` 的预发布；换成 node-semver 默认规则则是 **false**。把 `0.2.1-rc.4` 显式加入 `dsh.engines.dsh` 与 peer `@deepseek-ai/dsh-settings` 两处范围后，它在两种规则下**都**接纳（实测 strict 也变 true）。`0.3.0` 仍在大门外（实测 REJECTED）。
- **rc.3 → rc.4 逐包核对，本插件消费的接口全部完好。** 六个直接消费的官方包里，`dsh-settings`、`dsh-client-ui-settings`、`dsh-api-remotes`、`dsh-client-connection`、`dsh-api-session-controller` **五包只有 `package.json` 一个文件不同**，库代码与类型声明逐字节相同。`dsh-client-ui-conversation` 只改了两处：删掉 locale 键 `session.moreViewsCurrent`（`locales.d.ts` 与 `lib/client.js`），以及给 View 标签加了「文字溢出才出现」的 tooltip（`ViewTabLabel` / `labelNeedsTooltip`）。本插件注册的槽位契约与 `composer-blocks` 的 `storeFor`、`input.for(`、`InputState.phase` 四态、`ctx.settings.describe()`/`mutate`、`ctx.configForms.get(entryId)`、`connection.state` 全部未动；本插件也从不引用该 locale 键。
- **真实 profile 端到端**：`dsh --profile web --dump-config` 在 `0.2.1-rc.4` 上退出码 0、**stderr 零行**，`dsh-quick-replies` 行在合成树里。
- **类型面钉到 `0.2.1-rc.4`**：`devDependencies` 的 `@deepseek-ai/dsh-settings` 从 `0.2.1-rc.3` 改为 `0.2.1-rc.4`，类型检查直接针对 rc.4。98 项测试全部通过，`pnpm run verify` 全绿（含 pack dry-run 产出 `0.1.17`）。
- **产品代码零变化**：`src/` 未改，构建出的 `lib/index.js`、`lib/client.js`、`lib/index.d.ts` 与 npm 上 `0.1.16` 的 tarball 逐字节相同——没有迁移数据、没有改配置。
- **文档同步**：两份 README 的顶部支持声明、兼容段与兼容表各加一行 `0.1.17`（中英文一致）；`docs/releases/v0.1.17.md` 按现行双语版式写。

## 0.1.16 — 2026-10-23

- Declare compatibility with DSH `0.2.1-rc.3` in the DSH engine range, settings peer range and compatibility matrix; pin the settings development dependency to the same release.
- Review rc.2 → rc.3 changes in the six directly consumed official packages: settings and connection implementations are unchanged; session-controller changes only a declaration comment; conversation draft initialization, view actions/pins and analytics changes do not alter the dock, session prompt, input-phase or settings interfaces used here. No product source changes are required.
- Synchronize English and Chinese README support statements and compatibility tables with plugin `0.1.16` / DSH `0.2.1-rc.3`, and add bilingual release notes.
- Validation covers typechecks, tests, build and package checks. Live browser interaction is not claimed: the connected Client did not expose the requested dock in Inspect. No profile or other workspace plugin was changed.

## 0.1.15 — 2026-10-17

Verified DeepSeek Harness: `0.2.1-rc.2`（npm dist-tag `next`；`alpha` 停在 `0.2.1-alpha.5`，`latest` 仍是 `0.2.0-rc.2`），同时保持对 `0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.1-alpha.1`、`0.2.0-rc.2`、`0.2.0-rc.1` 与整条 `0.1.7` 线的兼容声明。

**本版声明支持 DSH `0.2.1-rc.2`——`0.2.1` 的首个候选版，也是本插件第一次面向 RC 而非 alpha 做声明。产品代码与 `0.1.14` 逐字节相同：没有迁移数据、没有改配置。**

- **门禁放行，但此前只靠宽松规则**：用 DSH 自带的 `evaluatePluginCompatibility` 实测，`0.1.14` 的 manifest 对 `0.2.1-rc.2` 是 ADMITTED，靠的是尾段 `>=0.2.0 <0.3.0` 在门禁的 `includePrerelease` 下接纳排序高于 `0.2.0` 的预发布；换成 node-semver 默认规则则是 **false**（预发布要放行，需要同一比较器集合里存在同 `major.minor.patch` 且带预发布标签的比较器——尾段那两个比较器的 tuple 是 `0.2.0` 与 `0.3.0`，证不到 `0.2.1`）。把 `0.2.1-rc.2` 显式加入 `dsh.engines.dsh` 与 peer `@deepseek-ai/dsh-settings` 两处范围后，它在两种规则下**都**接纳（实测 strict 也变 true）。`0.2.1-rc.1` 未实测、故意不声明，仍只由尾段在门禁侧接纳；`0.2.0`/`0.2.1` 正式版照常接纳，`0.3.0` 仍在大门外（实测 REJECTED）。
- **真实 profile 端到端**：`dsh --profile web --dump-config` 在 `0.2.1-rc.2` 上退出码 0、**stderr 零行**，`dsh-quick-replies` 行在合成树里。
- **alpha.5 → rc.2 逐包核对：这是一次纯元数据发布。** 本插件消费的六个包——`@deepseek-ai/dsh-client-ui-settings`、`dsh-settings`、`dsh-api-remotes`、`dsh-client-connection`、`dsh-api-session-controller`、`dsh-client-ui-conversation`——**每一个的整棵包树都只差 `package.json` 一个文件**，即 `lib/` 与全部类型声明与 alpha.5 逐字节相同。因此 `ctx.configForms.get(entryId)`、`ctx.settings.describe()`、`remote.settings` 的 `describe`/`mutate`、`remote.$on('settings/document-updated')`、`connection.state`/`connection/reset`、`sessions.binding`/`scope`、`composer-blocks` 的 `storeFor`、`input.for(`、`InputState.phase` 四态、以及本插件注册的槽位契约 `contract/slots.d.ts` 全部未动。这一版比 alpha.4→alpha.5 还要干净：连 `dsh-api-remotes` 那 39 字节的客户端 bundle 差异都没有了。
- **`devDependencies` 的 `@deepseek-ai/dsh-settings` 从 `0.2.1-alpha.5` 钉到 `0.2.1-rc.2`**：本仓库类型检查从「直接针对 alpha.5」升级为「直接针对 `0.2.1-rc.2`」。98 项测试全部通过，`pnpm run verify` 全绿（含 pack dry-run 产出 `0.1.15`）。
- **文档与产物一致性**：两份 README 的顶部支持声明、兼容段与兼容表各加一行 `0.1.15`（中英文同步）；`docs/releases/v0.1.15.md` 按现行版式写。发 tag 前逐项核对过 README 中英文、release notes 标题与锚点、以及"支持的 DSH 版本号"三处口径一致；发布后另取了 npm 上的 tarball 与本地构建产物逐文件比对，确认包内容同步。

## 0.1.14 — 2026-10-16

Verified DeepSeek Harness: `0.2.1-alpha.5`（npm dist-tag `alpha`；`latest`/`next` 仍是 `0.2.0-rc.2`），同时保持对 `0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.1-alpha.1`、`0.2.0-rc.2`、`0.2.0-rc.1` 与整条 `0.1.7` 线的兼容声明。

**本版声明支持最新 DSH `0.2.1-alpha.5`：产品代码与 `0.1.13` 逐字节相同——没有迁移数据、没有改配置。`0.1.13` 其实已经能在 alpha.5 上装载，本版把已验证版本写明，并钉高类型检查所用的宿主类型面。**

- **门禁放行，但此前只靠宽松规则**：用 DSH 自带的 `evaluatePluginCompatibility` 实测，`0.1.13` 的 manifest 对 `0.2.1-alpha.5` 是 ADMITTED，靠的是尾段 `>=0.2.0 <0.3.0` 在门禁的 `includePrerelease` 下接纳排序高于 `0.2.0` 的预发布；换成 node-semver 默认规则则是 **false**。把 `0.2.1-alpha.5` 显式加入 `dsh.engines.dsh` 与 peer `@deepseek-ai/dsh-settings` 两处范围后，它在两种规则下**都**接纳（实测 strict 也变 true）。`0.3.0` 仍在大门外（实测 REJECTED）。
- **真实 profile 端到端**：`dsh --profile web --dump-config` 在 alpha.5 上退出码 0、**stderr 零行**，`dsh-quick-replies` 行在合成树里。
- **alpha.4 → alpha.5 逐包核对，本插件消费的接口全部完好**，而且这一版比上一版安静得多：
  - `@deepseek-ai/dsh-client-ui-settings`、`@deepseek-ai/dsh-settings`、`@deepseek-ai/dsh-client-connection`、`@deepseek-ai/dsh-api-session-controller`、`@deepseek-ai/dsh-client-ui-conversation` **五包都只有 `package.json` 不同**，库代码与类型声明逐字节相同 → `ctx.configForms.get(entryId)`、`ctx.settings.describe()`、`connection.state`/`connection/reset`、`sessions.binding`/`scope`、`composer-blocks` 的 `storeFor`、`input.for(`、`InputState.phase` 四态全部未动。上一版改动较多的 `ui-conversation` 这次**零代码变化**，本插件注册的槽位契约 `contract/slots.d.ts` 仍与 alpha.4 完全相同。
  - `@deepseek-ai/dsh-api-remotes` 只有 `lib/client.js` 与 manifest 变化，**类型面零 diff**（客户端 bundle 体积 1083959 → 1083920 字节，仅 −39 字节）。`settings/document-updated` 仍在 `lib/types/remote-events.d.ts` 的前向事件表里（`mode: "emit"`）、仍在宿主 `lib/index.js` 中；`$on` 仍在 4 个类型文件里。
- **`devDependencies` 的 `@deepseek-ai/dsh-settings` 从 `0.2.1-alpha.4` 钉到 `0.2.1-alpha.5`**：本仓库类型检查从「直接针对 alpha.4」升级为「直接针对 alpha.5」。98 项测试全部通过，`pnpm run verify` 全绿（含 pack dry-run 产出 `0.1.14`）。
- **文档**：两份 README 的顶部支持声明、兼容段与兼容表各加一行 `0.1.14`（中英文同步）；`docs/releases/v0.1.14.md` 按现行版式写（双语锚点 + 一句话 + 三条要点 + 升级命令）。发版前逐项核对过：README 中英文、release notes 标题与锚点、以及"支持的 DSH 版本号"三处口径一致。

## 0.1.13 — 2026-10-16

Verified DeepSeek Harness: `0.2.1-alpha.4`（npm dist-tag `alpha`；`latest`/`next` 仍是 `0.2.0-rc.2`），同时保持对 `0.2.1-alpha.3`、`0.2.1-alpha.1`、`0.2.0-rc.2`、`0.2.0-rc.1` 与整条 `0.1.7` 线的兼容声明。

**本版声明支持最新 DSH `0.2.1-alpha.4`：产品代码与 `0.1.12` 逐字节相同——没有迁移数据、没有改配置。`0.1.12` 其实已经能在 alpha.4 上装载，本版把已验证版本写明，并钉高类型检查所用的宿主类型面。**

- **门禁放行，但此前只靠宽松规则**：用 DSH 自带的 `evaluatePluginCompatibility` 实测，`0.1.12` 的 manifest 对 `0.2.1-alpha.4` 是 ADMITTED，靠的是尾段 `>=0.2.0 <0.3.0` 在门禁的 `includePrerelease` 下接纳排序高于 `0.2.0` 的预发布；换成 node-semver 默认规则则是 **false**。本版把 `0.2.1-alpha.4` 显式加入 `dsh.engines.dsh` 与 peer `@deepseek-ai/dsh-settings` 两处范围后，它在两种规则下**都**接纳。`0.2.1-alpha.2` 仍未实测、故意不声明，只由尾段在门禁侧接纳；`0.2.0`/`0.2.1` 正式版照常接纳，`0.3.0` 仍在大门外（实测 REJECTED）。
- **真实 profile 端到端**：`dsh --profile web --dump-config` 在 alpha.4 上退出码 0、**stderr 零行**，`dsh-quick-replies` 行在合成树里。
- **alpha.3 → alpha.4 逐包核对，插件消费的接口全部完好**：
  - `@deepseek-ai/dsh-client-ui-settings`、`@deepseek-ai/dsh-settings`、`@deepseek-ai/dsh-client-connection` 三包**只有 `package.json` 不同**，库代码逐字节相同 → `ctx.configForms.get(entryId)`、`ctx.settings.describe()`、`connection.state`、`connection/reset` 均未动。
  - `@deepseek-ai/dsh-api-session-controller` 只有 `typert.host.js` 与 manifest 变化，**客户端契约零 diff** → `sessions.binding`/`scope` 未动。
  - `@deepseek-ai/dsh-api-remotes` 有 7 个文件变化，但 `settings/document-updated` 在前向事件表里仍是 `mode: "emit"`（本次只是在它前面新增了一条无关的 `plugin-market/changed`），`$on` 与 settings 命名空间面都在。
  - `@deepseek-ai/dsh-client-ui-conversation` 变化最多（17 个文件），但**本插件注册的槽位契约 `contract/slots.d.ts` 零 diff**，`conversation.input.dock` 声明未动；`composer-blocks` 的 `storeFor` 与 `input.for(` 未动；`InputState.phase` 四个取值 `'plain' | 'adjudicating' | 'claimed' | 'submitting'` 逐字未变（`contract/input.d.ts:268`）。
- **alpha.4 里唯一实质的客户端改动与本插件无关**：命令 chip 模型（新增 `CommandClaim` 解析入口 `resolveClaim`，`InputEvent` 的 `draft-changed` 载荷由 `{ draft: string }` 改为 `{ command: CommandClaim | undefined }`，`beginCommand` 改走 chip）。本插件在 `src/` 里对 `InputEvent`、`draft-changed`、`resolveClaim`、`CommandClaim`、`beginCommand` 的引用**全为 0 处**——它只读输入机的 `phase`，从不订阅输入事件、也从不改写草稿（这是它既有的设计边界）。
- **`devDependencies` 的 `@deepseek-ai/dsh-settings` 从 `0.2.1-alpha.3` 钉到 `0.2.1-alpha.4`**：本仓库类型检查从「直接针对 alpha.3」升级为「直接针对 alpha.4」。98 项测试全部通过，`pnpm run verify` 全绿（含 pack dry-run 产出 `0.1.13`）。
- **文档**：两份 README 的顶部支持声明、兼容段与兼容表各加一行 `0.1.13`；`docs/releases/v0.1.13.md` 按现行版式写（双语锚点 + 一句话 + 三条要点 + 升级命令）。

## 0.1.12 — 2026-10-15

Verified DeepSeek Harness: `0.2.1-alpha.3`（与 `0.1.10` / `0.1.11` 同一目标）。

**清掉设置通道里已经死掉的 `mode` 字段——这正是 `0.1.10` 里明确记为「已知漂移、有意不修」的那一处。行为零变化，只是不再让代码假装存在第二条存储路径。**

- **背景**：DSH `0.2.1-alpha.3` 从 `@deepseek-ai/dsh-client-ui-settings` 的 `ConfigFormSnapshot` 删除了 `mode`（`'host' | 'memory'`），并整体移除客户端「非 loopback ⇒ memory 持久化」概念。本插件 `configFormScope.ts` 仍在投影该字段，运行时恒为 `undefined`：`libraryStore` 的可写判定 `snap.writable === true && snap.mode !== 'memory'` 退化成 `snap.writable === true`（结论本就相同），而 `'memory'` 那条存储提示在 alpha.1 上就已不可达（`stateOf` 被 `status === 'unavailable'` 的提前返回挡住）。
- **契约**：`SettingsScopeSnapshotLike` 去掉 `mode`；`ConfigFormSnapshotLike` 与 `configFormScope` 的投影同步去掉；模块注释改为按 `status` 说明通道选择，并写明 `mode` 已被上游在 alpha.3 删除。
- **两个通道**：`settingsChannel` 的 `LOADING_SNAPSHOT` 与 `hostDirectScope` 的三个快照构造去掉 `mode: 'host'`；两处 `sameSnapshot` 去掉 `a.mode === b.mode`（该字段对官方通道恒 `undefined`、对直连通道恒 `'host'`，从不参与有效比较）。`hostDirectScope` 的模块注释同时把「DSH 对任何非 loopback 页面关闭 Host 持久化」限定为 `0.2.1-alpha.1` 及更早，并说明 alpha.3 起该通道是休眠回退。
- **存储层与 UI**：`StorageNote` 去掉 `'memory'`；`stateOf` 的可写判定与提示简化为 `writable === true` 与 `writable ? 'ok' : 'readonly'`；`libraryStateOf` 入参类型去掉 `mode`；`i18n.ts` 删除 `storage.note.memory` 中英文案；`texts.ts` 删除对应 `case`；`shared/types.ts` 的 `LibraryStatus` 注释去掉「memory mode」措辞。
- **测试**：`library.spec.ts` 的「memory mode is read-only…」改名为「a non-writable scope is read-only…」，断言从 `note === 'memory'` 改为 `'readonly'`（这条现在覆盖的是设置不可写的真实路径）；`makeScope` 辅助函数去掉 `mode` 入参与默认值；`configFormScope.spec.ts` / `settingsChannel.spec.ts` / `dock.spec.tsx` / `manage.spec.tsx` 的全部 `mode` 夹具与断言删除，两处测试名与头注释去掉「memory-only / pinned to memory」措辞。测试数仍是 **98 项全通过**——没有丢掉覆盖，只是同一条用例换了更准确的名字。
- **验证**：`pnpm run verify` 全绿（两个 tsc + 98 测试 + build + pack dry-run）；产出的 `lib/client.js` 已不含 `storage.note.memory`。

## 0.1.11 — 2026-10-15

Verified DeepSeek Harness: `0.2.1-alpha.3`（与 `0.1.10` 同一目标；本次只改文档）。

**纯文档版：修正两份 README 里的「局域网页面」说明，业务代码与 `0.1.10` 逐字节相同——升级不改变任何行为。发这一版是因为 npm 页面展示的是已发布包里的 README，只有重新发一版才能把改对的文档送上去。**

- **旧说法在 `0.2.1-alpha.3` 上已不成立**：原文断言「DSH 对来源不是 loopback 的页面会关闭 Host 设置持久化，所有依赖设置的界面随之失效」，并把本插件的 LAN 直连通道描述成必需。核对两版客户端 bundle 后确认：`0.2.1-alpha.1` 的 `@deepseek-ai/dsh-client-ui-settings` 里有 `const persistence = ctx.remote.$host.isLoopback ? "host" : "memory"`，这个 `memory` 让共享镜像永不发 `settings.describe`、表单恒为 `unavailable`，于是 `hostDirectScope` 那条回退成为必需；`0.2.1-alpha.3` 把这一行连同整个客户端持久化概念一并删掉（该 bundle 里 `isLoopback` / `persistence` / `$host` 均 0 次出现），alpha.3 的表单只在 Host 的 describe 答案里缺该 namespace 时才 `unavailable`。Host 侧 `@deepseek-ai/dsh-settings` 的 `lib/` 在 alpha.1↔alpha.3 之间**逐字节相同**，且不含任何按来源（loopback / principal / authority / peer）的判定，所以非回环页面会照常拿到那一份共享设置。结论：LAN 直连通道在 alpha.3 上退化为休眠，读写导入导出走官方表单；对更旧的 DSH 它仍然必需。
- **两份 README 改为按 DSH 版本分开讲**：`0.2.1-alpha.1` 及更早是什么行为、`0.2.1-alpha.3` 起是什么行为，中英文逐句对应。末尾的 `window.__DSH_TRANSPORT__ = { …, ownsHost: true }` 变通保留，但措辞改为「`ctx.connection.isLoopback` 会据此为真，**仍以此为准的**界面一并恢复」——因为 alpha.3 里 `ui-settings-general` 的文档控制器等界面仍在读 `$host.isLoopback`，而共享的 `configForms` 已经不看它了；`ownsHost: true` 本身在 alpha.3 依旧有效（`dsh-client-connection` 里 `isLoopback: transport?.ownsHost === true || pageLocation === void 0 || isLoopbackHostname(...)`）。
- **兼容表补 `0.1.11` 一行**，两份 README 的顶部支持声明与兼容段落同步到 `0.1.11`。`package.json` 的 peer 范围、`dsh.engines.dsh`、`dsh.compatibility.dshReleases`、devDependency 均与 `0.1.10` 一致（都是 `0.2.1-alpha.3`）——本次没有任何兼容性改动。
- **顺手核对的两件事**：Release 正文格式与家族主流一致（双语锚点 + `⚠️ 调整` / `⚠️ Changed` + `### 升级` / `### Upgrade`，与 `dsh-session-colors` v0.1.8、`dsh-update-status` v0.4.2 同构；`dsh-lan-guard`、`dsh-notify` 用的是它们各自的 `🔌` 小节样式）；`pnpm run verify` 与 98/98 测试仍全绿。

## 0.1.10 — 2026-10-15

Verified DeepSeek Harness: `0.2.1-alpha.3`（npm dist-tag `alpha`；`latest`/`next` 仍是 `0.2.0-rc.2`），同时保持对 `0.2.1-alpha.1`、`0.2.0-rc.2`、`0.2.0-rc.1` 与整条 `0.1.7` 线的兼容声明。

**本版声明支持最新 DSH `0.2.1-alpha.3`：产品代码与 `0.1.9` 逐字节相同——没有迁移数据、没有改配置。0.1.9 那个版本其实已经能在 alpha.3 上装载，本版只是把已验证版本写明，并钉高类型检查所用的宿主类型面。**

- **门禁放行，且不依赖版本豁免**：`dsh --profile web --dump-config` 退出码 0、stderr 零警告，`dsh-quick-replies` 条目在合成树里（`config.items` 完整）。DSH 的门禁是 `@deepseek-ai/dsh-app-boot` 的 `evaluatePluginCompatibility`，它**只**比对 `@deepseek-ai/dsh-*` 前缀的 peerDependencies，且用 `semver.satisfies(..., { includePrerelease: true })`。本插件的 peer 尾段 `>=0.2.0 <0.3.0` 只在宽松规则下接纳 `0.2.1-alpha.2`/`alpha.3`（node-semver 默认规则下 `0.2.1-alpha.1` 这个「同 tuple + 预发布」比较器只能证明它自己，`alpha.3` 不在其中）；`plugin_manager list_version_exemptions` 显示本插件**没有**任何豁免，走的是原生通过——这点重要，因为精确版本豁免不跨运行时继承。
- **peer 与 `dsh.engines.dsh` 显式加入 `0.2.1-alpha.3`**：两处范围改为 `>=0.1.7-alpha.2 <0.2.0-0 || 0.2.0-rc.1 || 0.2.0-rc.2 || 0.2.1-alpha.1 || 0.2.1-alpha.3 || >=0.2.0 <0.3.0`。加入后 `0.2.1-alpha.3` 在 node-semver 默认规则与门禁的 `includePrerelease` 规则下**都**接纳；`0.2.1-alpha.2` 等未实测的预发布仍只由尾段在门禁侧接纳，`0.2.0`/`0.2.1` 正式版照常接纳，`0.3.0` 仍在大门外。只声明实测过的版本，是沿用 `0.1.9` 的做法。
- **宿主面逐字节核对**：`@deepseek-ai/dsh-settings` 的 `lib/` 在 `0.2.1-alpha.1` 与 `0.2.1-alpha.3` 之间**完全相同**（两版只差 `locale/` 与 `package.json`），所以本插件宿主半边调用的 `ctx.settings.describe()` 与 `ctx.inject(['settings'])` 未动。
- **插件消费的客户端契约逐项仍在**：`ctx.configForms.get(entryId)`、`remote.settings` 的 `describe`/`mutate`、`remote.$on('settings/document-updated')`（前向事件表里仍是 `mode: "emit"` 且未声明 `resources`，即走 `global`）、`connection.state.getSnapshot()` 三态、`connection/reset` 事件（类型声明仍在，发射方是 `dsh-api-gateway` 的浏览器半边）、`sessions.binding`/`scope`、`conversation.blocks.storeFor`、`input.for().state.getSnapshot().phase` 四态、以及 `conversation.input.dock` 槽位声明。
- **alpha.3 新增的访问控制层不挡本插件**：`dsh-client-connection` 把浏览器 peer 建成 `principal: { kind: "owner" }`，gateway 只在 `principal.kind !== "owner"` 时才征询 `remoteAccess.decide()`。实测非 loopback 页面注入的 `__DSH_REMOTE_ACCESS__` 就是 `{"type":"baseline","owner":true}`，所以手机上那条 LAN 通路上的设置读写不被收紧。
- **已知漂移（本版有意不修，记录在案）**：alpha.3 从 `ui-settings` **删除了 `ConfigFormSnapshot.mode`（`'host' | 'memory'`）**，并整体移除客户端「非 loopback ⇒ memory 持久化」的概念（该 bundle 里的 `persistence`、`remote.$host.isLoopback` 一并消失，alpha.1 曾是 `status: persistence === "host" ? "loading" : "unavailable"`）。本插件 `src/client/settings/configFormScope.ts` 仍在读 `snapshot.mode`，运行时该字段现在恒为 `undefined`。影响是**中性的**：`libraryStore` 的可写判定 `snap.writable === true && snap.mode !== 'memory'` 退化为 `snap.writable === true`（结论不变），而 `'memory'` 那条存储提示在 `stateOf` 里本来就被 `status === 'unavailable'` 的提前返回挡住、两个版本下都不可达。LAN 回退判的是 `status === 'unavailable'` 而不是 `mode`，所以 `hostDirectScope` 仍然有效；alpha.3 不再把非 loopback 页面强制钉成 unavailable，因此手机上现在多半直接走官方通路、直连通道退化为休眠回退——两条路都给同一份共享库。清理这处死代码留作后续单独的版本，不与本次声明式发版混在一起。
- **真实 profile 端到端**：门禁与合成树见上；另有运行态实测——LAN 页面（非 loopback，走 `3081`）的模块清单里含 `{"id":"dsh-quick-replies","url":"plugins/??dsh-quick-replies/client.js&rev=…"}`，该 URL 取回 200（107 KB），其声明的 5 个 inject 目标也都在该页面的客户端模块表内。
- **`devDependencies` 的 `@deepseek-ai/dsh-settings` 从 `0.2.1-alpha.1` 钉到 `0.2.1-alpha.3`**：本仓库类型检查从「直接针对 `0.2.1-alpha.1`」升级为「直接针对 `0.2.1-alpha.3`」。98 项测试全部通过（含按 harness 方式装载 `lib/` 产物的 lane），`pnpm run verify` 全绿。
- **文档**：两份 README 的顶部支持声明、兼容段与兼容表各加一行 `0.1.10`；`docs/releases/v0.1.10.md` 按现行版式写（双语锚点 + 一句话 + 三条要点 + 升级命令）。

## 0.1.9 — 2026-10-08

Verified DeepSeek Harness: `0.2.1-alpha.1`（2026-10-03 发布），同时保持对 `0.2.0-rc.2`、`0.2.0-rc.1` 与整条 `0.1.7` 线的兼容声明。

**本版声明支持最新 DSH `0.2.1-alpha.1`：接口零破坏，业务代码与 `0.1.8` 完全相同——升级无需迁移数据、无需改配置。改动只有兼容声明、文档与开发依赖的钉版。同时把两份 README 从「实现说明」重写为「讲重点」，删去三段长篇接口论证。**

- **门禁放行**：用 DSH 自带的门禁函数（`@deepseek-ai/dsh-app-boot` 的 `evaluatePluginCompatibility`）实测 `0.1.8`/`0.1.9` 的 manifest → 通过。`0.1.8` 的范围其实已经能装载 `0.2.1-alpha.1`（尾段 `>=0.2.0 <0.3.0` 在门禁的 `includePrerelease: true` 下把排序高于 `0.2.0` 的预发布一并接纳），所以这次不是修 bug，而是把已验证版本写明。
- **peer 范围显式加入 `0.2.1-alpha.1`**：`dsh.engines.dsh` 与 `peerDependencies['@deepseek-ai/dsh-settings']` 改为 `>=0.1.7-alpha.2 <0.2.0-0 || 0.2.0-rc.1 || 0.2.0-rc.2 || 0.2.1-alpha.1 || >=0.2.0 <0.3.0`。加入后 `0.2.1-alpha.1` 在 node-semver 默认规则与门禁的 `includePrerelease` 规则下**都**接纳（此前只靠后者）；`0.2.1-alpha.2` 等后续预发布仍由尾段在门禁侧接纳，`0.2.0`/`0.2.1` 正式版照常接纳，`0.3.0` 仍在大门外。
- **真实 profile 端到端实测**：`dsh --profile web --dump-config` 退出码 0、**stderr 零 skip 警告**；`dsh-quick-replies` 条目存在且未被禁用，`config.items` 完整呈现用户自定义条目，说明宿主半边被 import 且 schemastery Config 解析成功（profile 里当时装的是 `0.1.8`）。
- **rc.2 → 0.2.1-alpha.1 源码逐项核对，插件消费的契约全部未变**：`ui-conversation` 的 `contract/slots.ts` 里 `conversation.input.dock` 声明未变（`kind:'list'`、`scope:'session'`、owner `InputZone`）；`packages/client/web/src/seed.ts` 的客户端静态模块表未变，仍与 `tsdown.config.ts` 的 9 个平台模块一一对应；`input/service.ts` 的 `prompt(content, mode, signal, requestId)` 调用点未变；`InputState.phase` 四个取值逐字未变；`SessionInput.state`、`contract/composer-blocks.ts` 的 `storeFor(sessionId)` 未变；`packages/settings/settings` 与 `ui-settings` 只改 README；`settings.configure(presentation, owner)` 两版同在 `settings/src/index.ts:266`；harness 的 `packages/client/tsdown.client.ts` 的 banner/intro/footer 契约未变（只改了一处文档注释），插件 client bundle 的 `window.__ModuleLoader__.load({id, factory})` + `var module = { exports: {} }` 写法仍成立。
- **本版唯一的破坏性客户端契约改动不影响本插件**：新增草稿文档模型（`DraftSnapshot`/`DraftInput`/`DraftReference`），并把 `ConversationSessionInjected.bindDraftMirror(write:(text)=>void)` 改名为 `bindDraftPersistence(write:(draft: DraftSnapshot)=>void)`、`ConversationStoreState.draft` 由 `string` 变 `DraftInput`——这些都在 session-injected 插槽契约上，而本插件只注册 `conversation.input.dock`、从不改写草稿，公开的 `SessionInput.setDraft(text: string)` 签名也未变。官方另两条「需更新」说明同样不适用：移除运行时 invariant 插件与 `./invariant` 导出（本插件无此入口）、输入区统计拆为 `activity`/`usage`（本插件不注册 `stats` 行）。
- **样式认领修复（「启停插件时其他插件样式被移除」）对本插件安全**：`modules/src/client/system.ts` 的 `claimStyles` 现在只认领「factory 运行前不存在」的 `style:not([data-plugin])`；本插件 `installStyles()` 自建标签时立即写 `data-plugin`，属预标记，走 `style[data-plugin="<id>"]` 的 owned 路径，新旧行为一致。
- **文档**：两份 README 重写为短句讲重点（删掉 `0.1.7` 在 `rc.2` 上的长篇归因、逐字节契约论证与规则矩阵），兼容表每行一句话；`docs/releases/v0.1.9.md` 按现行版式写（双语锚点 + 一句话 + 三条要点 + 升级命令）。
- **`devDependencies` 的 `@deepseek-ai/dsh-settings` 钉到 `0.2.1-alpha.1`**：本仓库类型检查从「直接针对 `0.2.0-rc.2`」升级为「直接针对 `0.2.1-alpha.1`」。98 项测试全部通过（含按 harness 方式装载 `lib/` 产物的 lane）。

## 0.1.8 — 2026-09-30

Verified DeepSeek Harness: `0.2.0-rc.2`（2026-09-30 发布；npm dist-tag `next`），同时保持对 `0.2.0-rc.1` 与整条 `0.1.7` 线（`0.1.7-rc.2` / `0.1.7-rc.1` / `0.1.7-alpha.2`）的兼容声明。

**本版适配 DSH `0.2.0-rc.2`：运行时接口对本插件零破坏，业务代码与 `0.1.7` 完全相同——从 `0.1.7` 升级无需迁移数据、无需改配置。改动只有版本声明与文档。同时修掉了 `0.1.7` 在 `rc.2` 上被 profile 门禁拒载（快捷栏消失）的问题。**

- **问题定位：坏掉的是 npm 上的 `latest`，不是 profile 里那份旧版。** `0.1.7` 的 peer 上界 `<0.2.0-0` 是当时刻意用来挡未经验证的 `0.2.0-rc.2` 的；DSH 升到 `0.2.0-rc.2` 后，`0.2.0-rc.2` 既不等于 `0.2.0-rc.1` 也不小于 `0.2.0-0`，`@deepseek-ai/dsh-settings` 这个 peer 判定不满足，整个 bundle 被跳过。而本机 profile 里锁的是 `0.1.6`（范围 `>=0.1.7-alpha.2 <0.2.0`），它的通过**只是因为门禁用 `semver.satisfies(..., { includePrerelease: true })` 比对，该规则下 `<0.2.0` 会接纳 `0.2.0-rc.2`**；换成 node-semver 默认规则同样不接纳。所以任何 `pnpm update` 或新装拿到 `0.1.7` 的用户都会丢插件。
- **peer 范围显式加入 `0.2.0-rc.2`**。`dsh.engines.dsh` 与 `peerDependencies['@deepseek-ai/dsh-settings']` 改为 `>=0.1.7-alpha.2 <0.2.0-0 || 0.2.0-rc.1 || 0.2.0-rc.2 || >=0.2.0 <0.3.0`。**新范围的接纳表在 node-semver 默认规则与门禁的 `includePrerelease` 规则下完全一致**——这是相对 `0.1.6`（只在宽松规则下接纳 `rc.2`）与 `0.1.7`（两种规则下都不接纳 `rc.2`）的实质改进，声明终于与事实对齐。`0.2.0-rc.3` 等未验证预发布仍留在门外（`❌/❌`），`0.2.0` 正式版及 `0.2.x` 仍接纳。
- **用 DSH 自带的门禁函数实测**（`@deepseek-ai/dsh-app-boot` 的 `evaluatePluginCompatibility`，不是复刻逻辑）：`0.1.8` 的 manifest → 通过；npm 上 `0.1.7` 的 manifest → 判定不兼容（复现本次要修的现象）。
- **rc.1 → rc.2 源码逐项核对，本插件依赖的接口都没有不兼容变更**：`ui-conversation` 的 `contract/` 目录**零 diff**（`conversation.input.dock` 插槽契约不变）；`packages/client/web/src/seed.ts` 的 9 个平台模块表**零 diff**（与 `tsdown.config.ts` 基线一一对应，`window.__ModuleLoader__` 协议不变）；`ctx.configForms` 仍是官方设置通道且 `ui-settings` 的 `src/` 零 diff（`settingsScope` 仍不存在）；`settings/document-updated` 仍在发、仍在事件表里；会话 `prompt(content, mode, signal, requestId)` 的调用点与 `api/session-controller` 的 `src/` 均未变；`api/remotes` 只有增量（新增 `userQuestionsRemote`）。平台基线里唯一实质改动是 `ui-primitives`（`Input` 改 `forwardRef`、新增 `MenuGroup`、一处图标画法微调），本插件客户端半边不 import 这些模块（只用注入的平台 `require`），且 `forwardRef` 化对既有调用方向后兼容。
- **`dsh.compatibility.dshReleases` 记录 `0.2.0-rc.2`**，保留原有四条记录。
- **`devDependencies` 的 `@deepseek-ai/dsh-settings` 钉到 `0.2.0-rc.2`**：本仓库类型检查从「直接针对 `0.2.0-rc.1`」升级为「直接针对 `0.2.0-rc.2`」。98 项测试全部通过（含按 harness 方式装载 `lib/` 产物的 lane），`pnpm build` 产出三件套。
- **本次未做端到端装载实测**：`dsh --profile web --dump-config` 看到本条目无 skipping、快捷栏真的渲染出来，需要 profile（`~/.dsh`）里装到 `0.1.8` 之后才能做，改动 `~/.dsh` 不在本仓库范围内；上面那条门禁实测用的是 DSH 自己的判定函数，结论等价。`docs/releases/v0.1.8.md` 里对此有明确标注。

## 0.1.7 — 2026-09-29

Verified DeepSeek Harness: `0.2.0-rc.1`（2026-09-28 发布），同时保持对 `0.1.7-rc.2` / `0.1.7-rc.1` / `0.1.7-alpha.2` 的兼容声明。

**本版适配 DSH `0.2.0-rc.1`：运行时接口对本插件零破坏，代码与 `0.1.6` 完全相同——从 `0.1.6` 升级无需迁移数据、无需改配置。改动只有版本声明与文档。**

- **逐项核对了 0.2.0-rc.1 的实际产物与源码**，本插件依赖的接口都没有不兼容变更：
  - `conversation.input.dock` 插槽仍是 `kind: "list"`、`scope: "session"`、owner `InputZone`（`ui-conversation` 的 `contract/slots.ts`）；
  - 客户端静态模块表（`packages/client/web/src/seed.ts`）与本插件 `tsdown.config.ts` 的 9 个平台模块逐一对应（react / react-dom / cordis / client-store / ui-slots / ui-primitives / ui-dockkit 等），`window.__ModuleLoader__` 注册协议不变；
  - `ctx.configForms` 仍是官方设置通道（`ui-settings` 包仍在使用），`@deepseek-ai/dsh-settings` 的 `SettingsNamespace` / `volatile` / `SettingsProvider.configure` 类型契约未变（本仓库 typecheck 直接针对 `0.2.0-rc.1` 通过）；
  - `settings/document-updated` 事件仍在 settings 包事件表中，局域网兜底不受影响；
  - 会话 `session.prompt(content, mode, signal, requestId)` 签名未变（`ui-conversation` 的 `service.ts` 仍以相同参数调用）。
- **profile 门禁实测通过**：`dsh --profile web --dump-config` 中 `dsh-quick-replies` 0.1.6 正常装载，无 skipping 警告（0.2.0-rc.1 起门禁以 `semver.satisfies(..., { includePrerelease: true })` 检查 `@deepseek-ai/dsh-*` peer）。
- **peer 范围显式声明 0.2 线**。`dsh.engines.dsh` 与 `peerDependencies['@deepseek-ai/dsh-settings']` 从 `>=0.1.7-alpha.2 <0.2.0` 扩为 `>=0.1.7-alpha.2 <0.2.0-0 || 0.2.0-rc.1 || >=0.2.0 <0.3.0`：旧范围在 node-semver 默认预发布规则下并不接纳 `0.2.0-rc.1`（没有比较符写 `0.2.0` 元组），只是 DSH 门禁的 `includePrerelease` 放行了它；新范围把意图写明——显式接纳已验证的 `0.2.0-rc.1` 与将来的 `0.2.x` 正式版，同时用 `<0.2.0-0` 挡住未经验证的 `0.2.0-rc.2` 等预发布。`0.1.7` 线的接纳行为与之前完全一致（已用 semver 逐版本验证）。
- **`dsh.compatibility.dshReleases` 记录 `0.2.0-rc.1`**，保留原有三条 `0.1.7` 线记录。
- **`devDependencies` 的 `@deepseek-ai/dsh-settings` 钉到 `0.2.0-rc.1`**：本仓库类型检查从「等价于 rc.2」升级为「直接针对 0.2.0-rc.1」。98 项测试全部通过。

## 0.1.6 — 2026-09-25

Verified DeepSeek Harness: `0.1.7-rc.2`（官方最新的候选版本），同时兼容 `0.1.7-rc.1` 与 `0.1.7-alpha.2`。

**本版确认并声明对最新 `0.1.7-rc.2` 候选版本的支持。代码与 `0.1.5` 完全相同，存储模型也完全相同——从 `0.1.5` 升级无需迁移数据、无需改配置。**

- **逐包核对了 rc.1 → rc.2 的实际产物**，本插件依赖的接口都没有不兼容变更：`@deepseek-ai/dsh-settings` 的 `lib` 未变（仍无运行时 `register`，仍是 `describe` / `update` / `replace` / `mutate`）；`@deepseek-ai/dsh-client-ui-settings` 的 `lib/client.js` 未变（`ctx.configForms` 仍在，`ctx.settingsScope` 仍不存在）；`@deepseek-ai/dsh-api-settings-controller` 除 `package.json`/README 外完全一致（`settings.describe` / `settings.mutate` 未变）；`@deepseek-ai/dsh-client-connection` 的 `lib` 未变；`@deepseek-ai/dsh-api-remotes` 只有增量（新增 `schedule` 等 Remote 与凭据事件，局域网兜底依赖的 `settings/document-updated` 仍在）；`@deepseek-ai/dsh-api-session-controller` 的 `prompt` / `steer` / `queue` 面未变（仅新增 `initializeDefaultModel`）。
- **插槽契约未变**：`conversation.input.dock` 仍是 `kind: "list"`、`scope: "session"`，`quick-replies` occupant 照常注册；该插槽的 props 类型 rc.2 未改（rc.2 只在别处新增了 `stopShortcut` hook）。
- **rc.2 唯一可见的改动是设计令牌**：`@deepseek-ai/dsh-client-ui-theme` 定义 `--dsw-radius-*`（`sm/md/lg/xl/panel`）与 `--dsw-focus-ring-*`，宿主自己的 dock 面板圆角由字面 `12px` 改为 `var(--dsw-radius-lg)`（= 16px）。本插件的圆角是自持的 12px，因此与刷新后的宿主 dock 有约 4px 的观感差异；本版**刻意不改**——同一个 `--dsw-radius-lg` 在 rc.1 上也是 16px，而 rc.1 的宿主 dock 是 12px，跟随令牌只会把差异从最新版挪到旧版，属于纯观感取舍，不影响挂载、发送与存储。
- **peer 范围无需改动**：`>=0.1.7-alpha.2 <0.2.0` 在 node-semver 默认预发布规则下同时接纳 `0.1.7-alpha.2`、`0.1.7-rc.1` 与 `0.1.7-rc.2`（只要范围里有比较符写了同一个 `major.minor.patch`，该版本的预发布即被接纳）。`dsh.compatibility.dshReleases` 现同时记录三者。
- **文档**：中英文 README 在顶部与兼容性章节更新支持版本；顺带修正 README 中「配置了 `NPM_TOKEN` 才发布 npm」的过时说法——实际是 OIDC 可信发布。

## 0.1.5 — 2026-09-23

Verified DeepSeek Harness: `0.1.7-rc.1`（官方最新的候选版本），同时兼容 `0.1.7-alpha.2`。

**本版适配并验证了最新的 `0.1.7-rc.1` 候选版本。** 存储模型与 `0.1.4` 完全一致，**从 `0.1.4` 升级无需迁移数据、无需改配置**。

- **在运行中的 `0.1.7-rc.1` 实例上实测通过**：Host 侧 `Config.listConfigs` 仍把 `dsh-quick-replies` 识别为可配置的表单条目（`status: "schema"`），客户端 `conversation.input.dock` 的 `quick-replies` occupant 仍为 `active: true`，快捷栏照常渲染与读写。
- **核对过 rc.1 的实际代码与官方说明**：`ctx.configForms` 仍在、`ctx.settingsScope` 仍不存在、`dsh-settings` 仍无运行时 `register`；官方 rc.1 说明中「设置改由当前 Profile 的插件配置保存；旧 settings.yaml 仅尝试导入一次」正是 `0.1.4` 已适配的那批变更。
- **peer 范围无需改动**：`>=0.1.7-alpha.2 <0.2.0` 在 node-semver 默认预发布规则下同时接纳 `0.1.7-alpha.2` 与 `0.1.7-rc.1`（只要范围里有比较符写了同一个 `major.minor.patch`，该版本的预发布即被接纳）。`dsh.compatibility.dshReleases` 现同时记录两者。
- **清理 `0.1.4` 遗留**：删除已无调用方的 `assertSectionValid`（其注释仍引用 0.1.7 已移除的 Host registration validate hook）；两处**用户可见**的错误前缀由旧命名空间 `quick-replies:` 改为实际寻址的条目 id `dsh-quick-replies:`。
- **文档**：中英文 README 在顶部与兼容性章节明确标注已支持最新 RC。

## 0.1.4 — 2026-09-23

Verified DeepSeek Harness: `0.1.7-alpha.2`.

0.1.7 移除了本插件赖以工作的两套 API，因此这是一次必需的重写而非增量修补。**`0.1.4` 只支持 DSH `0.1.7-alpha.2`**；更早的 DSH（含 `0.1.6-alpha.2`）请继续用 `0.1.3`。

- **宿主半：`settings.register` 已不存在（致命项）**。0.1.7 的 `ctx.settings` 只投影各 Loader 条目自身 `Config` 的 **volatile** 字段，且**设置表单的命名空间就是条目 id**（`docs/subsystems/settings.md`）。原先 `sctx.settings.register(QR_NAMESPACE, schema, { base, applies, validate })` 会抛 `register is not a function` 并被容错吞掉，`quick-replies` 命名空间从此永远不存在，快捷栏在 0.1.7 上必然全灭。现在宿主半导出 `Config`（schemastery），`schemaVersion` 与 `items` 均标 `.volatile()`：库的每次编辑都提交进运行中的引用并发 `loader/volatile-update`，不会重挂载插件。原「四个内置回复」成为 `items` 的 schema 默认值（即解析后的 composition base）；用户删除全部条目写入 `items: []` 仍是用户层覆盖，不会退回内置。
- **命名空间改名**：`quick-replies` → `dsh-quick-replies`（= `cordis.patch.yml` 的 insert id）。`cordis.patch.yml` 里的 `id` 从此**就是**存储键，不可再改。
- **存储位置变更**：回复库不再写在 `~/.dsh/settings.yaml`，而是作为该条目的 `config` 落在当前 profile 的 `cordis.patch.yml`。这是 0.1.7 官方的插件偏好模型（`configEditor.edit()` 会为 bundle insert 出来的条目追加 profile override），写入仍是原子替换并保留 YAML 注释。
- **客户端：`ctx.settingsScope` 服务已不存在**。官方通道改为 `ctx.configForms.get(entryId)`（`@deepseek-ai/dsh-client-ui-settings`），新增 `configFormScope.ts` 把它投影到插件自己的 scope 契约上；`mutate` 返回 `false`（被拒）会翻译成拒绝，管理界面的冲突提示得以保留。回环页面依旧优先走官方通道，不多发线上读取；局域网页面依旧回落到 `remote.settings` 直连，跨设备共享语义不变。
- **抑制重复的自动表单页**：`Config` 出现后 DSH 会默认为该条目生成一个通用表单，与本插件自带的管理弹窗重复。按官方惯例（`ui-theme`、`ui-chat`、`ui-conversation` 同样做法）注册 `settings.configure({ auto: false })`；命名空间行本身仍留在 `settings.describe()` 中，读写不受影响。
- **`@deepseek-ai/schemastery` 由普通 dependency 改为 peer**（同时保留 devDependency）：DSH 0.1.7 只从运行安装解析 link 插件的 peer 依赖，普通依赖会在插件自己的 `node_modules` 下查找，而本仓库不提供该目录，`link:` 安装时 Host 半边会 import 失败。
- **兼容性声明修正**：`dsh.engines.dsh` 与 `dsh-settings` peer 范围改为 `>=0.1.7-alpha.2 <0.2.0`，`dsh.compatibility.dshReleases` 记 `0.1.7-alpha.2`。下界必须写这个 alpha：按 node-semver 默认预发布规则，`>=0.1.6-0 <0.2.0` 并不接纳 `0.1.7-alpha.2`。另补 `dsh.manifestVersion`，并在 `dsh.client.inject` 中补 `@deepseek-ai/dsh-api-remotes`（直连通道直接使用 `remote.settings`）。

## 0.1.3 — 2026-09-16

Verified DeepSeek Harness: `0.1.5-rc.1`.

- **局域网/非回环页面修复**：DSH 的 settings Client 对来源不是 loopback 的页面关闭 Host 持久化（官方 `dsh-client-ui-settings` README：*Non-loopback pages get no durable settings*）——`settingsScope` 直接返回 `unavailable`，且从不发送 `settings.describe`，于是手机等经局域网访问的设备上快捷栏只显示「回复库不可用，无法发送」。现在官方 scope 报告 `unavailable` 时，插件改用与官方 settings Client 相同的公开 Remote（`settings.describe` / `settings.mutate`）直连 Host 的 `quick-replies` 命名空间：回复库仍是 Host 上那一份、多设备共享，读写、可写性与 revision 栅栏语义与回环页面一致。
- 回环页面行为与线上请求完全不变：官方 scope 可用时，直连通道不会被打开（也不会多发一次 `settings.describe`）。
- 直连通道可安全降级：Remote 缺失、读取被拒或答案不合法时，仍然是诚实的 `unavailable`，绝不伪造数据；写被拒时以 Host 错误码拒绝（管理界面提示冲突），不会静默覆盖。
- 修复注入守卫：注入上下文中读取点号父级（`payload.remote`）会抛 `cannot get property "remote" without inject`，旧守卫先读它会导致整条设置接线中断；现在先读字面服务键 `payload['remote.settings']`，并把每次读取都包在容错内。
- 多设备同步：直连通道订阅 `settings/document-updated` 失效通知，并在重连后重读，局域网设备的库与另一台设备的编辑保持同步。

## 0.1.2 — 2026-09-10

Verified DeepSeek Harness: `0.1.5-rc.1`.

- Adapted the Web client half to DeepSeek Harness `0.1.5-rc.1`.
- Dropped `@deepseek-ai/dsh-client-ui-slots` from `dsh.client.inject` (it is a frozen platform module, not a boot-graph plugin).
- Read `conversation.input.dock` session identity from session-standard `sessionId` or the `InputZone` owner (`session.sessionId`).
- Declared compatibility with DSH `0.1.5-rc.1` and aligned `@deepseek-ai/dsh-settings` peer/dev pins.

## 0.1.1

- CI 只跑 Node 24，避免 jsdom/undici 在 Node 20 上失败。
- npm 发布改用 GitHub Actions OIDC Trusted Publisher，推 `v*` 标签即可发版。

## 0.1.0

- 在会话输入区提供可管理的快捷回复，点击即发送纯文本用户消息。
- 空闲时 `queue`，顶层会话运行中 `steer`；不触碰草稿、不 cancel/stop。
- 回复库保存在 DSH Host 全局设置 `quick-replies`，多设备共享。
- 窄容器自动折叠；管理弹窗支持增删改、排序、导入导出。
- 空会话（尚无历史）拒绝发送，避免误触发新会话。
