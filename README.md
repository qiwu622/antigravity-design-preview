<div align="center">

# antigravity-design-preview

**Google Antigravity 原生「设计预览画廊」插件（Skill + MCP App）**

先对齐视觉，再修改项目代码——在对话流和侧边栏内原生呈现多套风格迥异的交互式界面原型，支持左右悬浮切换、元素点选批注、📌 保留单选局部重绘与一键落地实施。

[![Antigravity Plugin](https://img.shields.io/badge/Antigravity-Plugin%20%2B%20MCP%20App-4c7dff?style=flat-square)](https://github.com/qiwu622/antigravity-design-preview)
[![Protocol](https://img.shields.io/badge/SEP--1865-MCP%20Apps-6366f1?style=flat-square)](#-架构与原理)
[![CSP Safe](https://img.shields.io/badge/Sandbox-Shadow%20DOM%20%2B%20Strict%20CSP-10b981?style=flat-square)](#-安全与隔离设计)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](./LICENSE)

</div>

---

## 适用场景与痛点

用 AI 编写前端界面时，不同模型或不同轮次的审美与需求**对齐程度往往参差不齐**，很难一次就输出你真正想要的效果：

- **直接改代码的返工成本极高**：一旦 AI 已经直接改动了业务源码，结果却不合心意——在不满意的半成品上继续硬改，往往越改越乱；如果回退重做，不仅白白消耗时间、Token 与上下文，重来一次依然不一定命中预期。
- **把“视觉对齐”前置到“改项目代码”之前**：启用 **`antigravity-design-preview`** 后，Agent 会先**完全不碰项目文件**，快速生成 3 套视觉风格迥异的自包含 HTML 原型，并通过 MCP App 直接渲染成无框左右悬浮画廊——不满意就一键换风格（或 **📌 保留满意方案仅刷新其余**），细节不顺眼就**直接点选页面元素打批注**；等视觉与交互完全对齐后，再一键发回对话正式落地到项目代码中。

> **兄弟项目**：如果你同时使用 DeepSeek Harness (DSH)，欢迎查看 DSH 版独立插件 [qiwu622/dsh-design-preview](https://github.com/qiwu622/dsh-design-preview)。

---

## 核心特性

| 模块 | 能力说明 |
| :--- | :--- |
| **无框左右悬浮切换舞台** | 内联渲染在 Antigravity 对话流中（`prefersBorder: false`），当前方案居中大画幅呈现，左右两侧悬浮露出相邻方案一角，点击任意一侧即可丝滑切换。 |
| **双入口（对话内联 + 侧边栏）** | 支持对话流直接内联预览（`show_design_previews`），同时注册 `aux_pane` 侧边栏入口（`open_design_preview_pane`）用于大画幅精修对比。 |
| **Shadow DOM 高清隔离渲染** | 专为 MCP App 严格 CSP 沙箱优化：自动重写作用域 CSS 并在 Shadow DOM 内隔离渲染，零嵌套 iframe 白屏风险、零黑边、秒级首屏呈现。 |
| **✦ 可视化元素点选批注** | 在精修视图中开启「点选元素批注」，鼠标悬停页面任意按钮、标题或区块显示高亮框与语义标签，点击即生成带 CSS 选择器的可编辑批注卡片。 |
| **📌 保留单选 + 一键换风格** | 支持对满意的 1～2 套方案点击「保留」，点击「换风格」时内置 6 种快捷视觉方向与自定义方向，保留锁定方案并仅重绘其余空位。 |
| **直连对话回传（MCP Apps SDK）** | 基于官方 `@modelcontextprotocol/ext-apps` SDK，支持 **`选用并立即实施`**（`app.sendMessage` 直接触发落地）与 **`附加到下条消息`**（`app.updateModelContext` 挂为上下文胶囊）。 |

---

## 快速安装

1. 将仓库克隆到 Antigravity 的全局插件目录：

```bash
git clone https://github.com/qiwu622/antigravity-design-preview.git ~/.gemini/config/plugins/design-preview
```

2. 安装服务端依赖并构建单文件 MCP App UI（仓库已预构建 `server/app.html`，如需自行重新构建可执行 `node ui/build.mjs`）：

```bash
cd ~/.gemini/config/plugins/design-preview/server
npm install --omit=dev
```

3. Antigravity 会自动发现 `~/.gemini/config/plugins/design-preview/plugin.json`，无需额外注册即可直接启用。

---

## 使用方式

在 Antigravity 对话中直接说：

- *“进入设计预览模式，为我的咖啡店首页出 3 套不同风格的设计方案”*
- *“先出 3 套不同风格的 SaaS 仪表盘预览，我选好并批注后再改项目代码”*

Agent 会自动激活 `skills/design-preview/SKILL.md`，先不改项目文件，生成 3 套风格迥异的自包含 HTML 并调用 `show_design_previews` 呈现交互式画廊。

---

## 架构与原理

```mermaid
flowchart LR
    User["用户提出界面需求"] --> Skill["design-preview Skill"]
    Skill -- "先不改项目文件，生成 3 套自包含 HTML" --> Tool["MCP Tool: show_design_previews"]
    Tool --> Server["MCP Server (server/index.mjs)"]
    Server -- "持久化 latest.json" --> Data["PLUGIN_DATA"]
    Server -- "返回 structuredContent + ui:// 资源" --> App["MCP App UI (server/app.html)"]
    App -- "Shadow DOM 无框悬浮画廊 / 批注 / 保留重绘" --> User
    User -- "选用并立即实施 / 换风格" --> Msg["app.sendMessage / updateModelContext"]
    Msg --> Agent["Antigravity 正式落地项目代码"]
```

### 目录结构

```text
design-preview/
├── plugin.json                # Antigravity 插件清单与推荐提示词
├── mcp_config.json            # MCP stdio 服务配置（使用 ${PLUGIN_ROOT} / ${PLUGIN_DATA}）
├── skills/
│   └── design-preview/
│       └── SKILL.md           # 触发预览模式与落地约束的 Agent Skill
├── server/
│   ├── index.mjs              # MCP stdio server（show_design_previews / open_design_preview_pane / get_latest_previews）
│   ├── app.html               # esbuild 打包后的自包含单文件 MCP App UI
│   └── package.json
├── ui/
│   ├── app.mjs                # 基于 @modelcontextprotocol/ext-apps 的前端交互逻辑
│   └── build.mjs              # 单文件 HTML 构建脚本
├── README.md
└── LICENSE
```

---

## 安全与隔离设计

- **严格遵循 MCP Apps (SEP-1865) 默认 CSP**：单文件内联打包，不请求任何外部 CDN 脚本或样式。
- **DOM 净化与 Shadow DOM 隔离**：渲染用户/模型生成的 HTML 原型前自动剥离 `<script>`、`<iframe>`、`<object>`、`<embed>`、`<base>` 与外部 `<link rel="stylesheet">`，仅保留纯内联视觉样式与结构，防止污染宿主视图。

---

## 许可证

本项目基于 [MIT License](./LICENSE) 开源。
