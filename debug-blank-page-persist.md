# Debug Session: blank-page-persist

**Status**: [OPEN]
**Created**: 2026-06-25
**Symptom**: 用户报告修复 `App.css` 引用 + 路由切换后,浏览器页面仍然白屏。
**Repro**: 在已运行的 Vite dev server (`:5173`) 打开页面,DOM 出现但视觉内容为空(或 console 有未捕获错误)。

## Hypotheses

| ID | 假设 | 验证方式 |
|----|------|----------|
| A | `main.jsx` 里 `import 'luckysheet'` 在 Vite ESM 解析阶段抛错(模块顶层执行失败,根组件未挂载) | 全局 `window.onerror` + `unhandledrejection` 上报,定位首个异常来源 |
| B | antd v5 + React 19 hook 兼容性问题(antd 5.x 在 React 19 下需要特定 patch) | 上报首个 React 渲染错误堆栈 |
| C | `Layout.jsx` 在 mount 时 `connectSocket()` / `getUnreadCount()` 抛错,把整个树打挂 | 拦截 Layout 渲染错误 |
| D | 浏览器 HMR 拿到旧版本,新代码尚未生效 / 浏览器缓存 | 检查上报的 `main.jsx` 标记是否被最新代码执行 |
| E | 路由 + lazy Suspense 配置问题,`Outlet` 渲染时抛错 | 拦截路由层错误 |

## Plan

1. 启动 Debug Server (端口 7777,空闲 1200s 自动退出)
2. 在 `main.jsx` 顶层加全局 `window.onerror` / `unhandledrejection` 上报
3. 在 `main.jsx` 加成功启动标记(证明模块被加载)
4. 用户刷新页面 → 我们读取 `.dbg/trae-debug-log-blank-page-persist.ndjson` → 定位根因

## Log

### 证据收集(curl 直连 dev server,绕过浏览器)

| 路径 | HTTP 状态 |
|------|----------|
| `GET /`              | 404 (空 body) |
| `GET /index.html`    | 404 (空 body) |
| `GET /src/main.jsx`  | 404 (空 body) |
| `GET /src/App.jsx`   | 404 (空 body) |
| `GET /@vite/client`  | 404 (空 body) |
| `GET /favicon.ico`   | 404 (空 body) |

→ dev server 自身挂了,跟代码无关。浏览器拿不到 HTML,所以你看到白屏。

### 进程排查(`lsof -nP -iTCP:5173`)

有两个 Vite 进程都试图监听 5173:

| PID | 启动时间 | 行为 |
|-----|----------|------|
| 54172 | 2026-06-26 10:15 (今天) | 监听 `*:5173`(新项目,正确) |
| 93270 | 2026-06-25 18:41 (昨天) | 监听 `127.0.0.1:5173`(**陈旧进程**) |

**根因**:Vite dev server 处于坏掉的状态 —— 中间件链对所有路径都返 404。两个进程共存(可能因 macOS `SO_REUSEPORT`)导致请求被路由到陈旧进程。两个 cwd 都是新项目路径,所以不是路径错位,是 Vite 内部挂了。

**最小修复**:杀掉两个 Vite 进程,在 `智能团队协作/team-collab/` 重启 `npm run dev`。
