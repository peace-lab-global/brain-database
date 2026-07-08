<p align="center">
  <img src="web/public/favicon.svg" width="80" height="80" alt="FightBrain Logo">
  <br>
  <strong>FightBrain</strong>
</p>

<p align="center">
  面向职场人士的脑科学科普与应用平台
  <br>
  Brain science corpus and web platform for working professionals.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.9-blue" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-8-purple" alt="Vite">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License">
</p>

---

## 项目结构

```
fight-brain/
├── fundamentals/         # 🧠 大脑基础 (6 cards)
├── attention/            # 🎯 注意力管理 (5 cards)
├── memory/               # 💾 记忆技巧 (5 cards)
├── decision/             # ⚖️ 决策优化 (5 cards)
├── creativity/           # 💡 创造力激发 (4 cards)
├── emotion/              # 💚 情绪管理 (4 cards)
├── stress/               # 🌊 压力管理 (4 cards)
├── sleep/                # 🌙 睡眠与大脑 (4 cards)
├── learning/             # 📖 学习科学 (5 cards)
├── collaboration/        # 🤝 团队脑科学 (4 cards)
├── learning-paths/       # 🚀 学习路径 (6 paths)
├── templates/            # 📋 脑科学模板 (6 templates)
├── prompts/              # 🤖 AI Prompt 系统
├── schema.md             # 数据模型说明
├── corpus/               # JSON 索引（自动从 .md 生成）
├── scripts/              # 构建脚本
└── web/                  # Web UI 前端应用
```

每个领域目录包含：
- `_index.md` — 领域概述
- `{card-id}.md` — 知识卡片（含 frontmatter 元数据）

## Quick Start

```bash
# 安装依赖（Web UI）
cd web && npm install

# 启动开发服务器
npm run dev
# 或从根目录
npm run dev

# 从 .md 文件重新生成 corpus JSON
npm run build:corpus

# 从 TS 源码重新生成 .md 文件
npm run generate:md
```

## 知识卡片格式

每张知识卡片使用 YAML frontmatter：

```yaml
---
id: fund-prefrontal
domain: fundamentals
title: "前额叶皮层：你的CEO"
titleEn: "Prefrontal Cortex: Your Inner CEO"
difficulty: beginner
icon: "🎓"
relatedCards: [fund-amygdala, stress-response]
---
```

## Web UI Features

- **脑科学百科** — 左侧知识浏览 + 右侧思维导图联动
- **思维导图** — 交互式 SVG 画布，支持缩放、折叠、AI 扩展
- **专注训练** — 基于神经科学的番茄钟
- **脑力测评** — 认知能力自测工具
- **AI 操作** — 展开子节点、精炼内容、脑科学解读、实践建议、自测题
- **多 LLM 支持** — 兼容任何 OpenAI 兼容 API

## Tech Stack

- **React 19** + **TypeScript 5.9** — UI framework
- **Vite 8** — Build tool
- **Markmap** — Mind map rendering (SVG + D3)
- **Zustand 5** — State management
- **Tailwind CSS 4** — Styling
- **Lucide** — Icons

## License

MIT
<p align="center">
  <img src="public/favicon.svg" width="80" height="80" alt="FightBrain Logo">
  <br>
  <strong>FightBrain</strong>
</p>

<p align="center">
  AI-powered mind map brainstorming tool in your browser.
  <br>
  Expand, refine, and reorganize your ideas with LLM.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.9-blue" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-8-purple" alt="Vite">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License">
</p>

---

## Features

- **Mind Map Canvas** — Interactive SVG-based mind map with zoom, pan, and collapse
- **AI-Powered Expansion** — Click any node and let LLM generate sub-topics (5 AI actions)
- **Node Editing** — Double-click to edit, right-click for full context menu
- **Keyboard Shortcuts** — Tab (add child), Enter (add sibling), Del (delete), Space (collapse), Ctrl+Z (undo)
- **Undo/Redo** — Full history stack with up to 50 snapshots
- **Export** — Markdown, SVG, and PNG export
- **Dark/Light Theme** — System-aware with manual toggle
- **Multi-LLM Support** — Works with any OpenAI-compatible API (Kimi, OpenAI, etc.)
- **Zero Backend** — Pure static site, API keys stored in your browser

## AI Actions

| Action | Description |
|--------|-------------|
| **Expand** | Generate creative sub-topics for a node |
| **Refine** | Optimize node wording for clarity |
| **Reorganize** | Merge, sort, and reclassify children |
| **Summarize** | Compress subtree into a summary |
| **Brainstorm** | Free-association creative expansion |

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Configuration

1. Open the app and click the **Settings** icon (gear) in the top-right toolbar
2. Select a preset model or enter custom API configuration:
   - **Kimi K2.5** — `https://api.moonshot.cn/v1`
   - **OpenAI GPT-4o** — `https://api.openai.com/v1`
   - Or any OpenAI-compatible endpoint
3. Paste your API key
4. Right-click any node to start brainstorming with AI

## Project Structure

```
src/
├── types/           # TypeScript type definitions
├── store/           # Zustand state management (undo/redo)
├── services/        # LLM API client (streaming SSE)
├── hooks/           # React hooks (Markmap lifecycle)
├── utils/           # Tree utilities & prompt templates
├── components/
│   ├── MindMap/     # SVG mind map canvas
│   ├── Toolbar/     # Top toolbar & keyboard shortcuts
│   ├── NodeActions/ # Right-click context menu
│   └── Settings/    # Settings dialog & export
├── App.tsx          # Root component
└── index.css        # Tailwind + markmap styles
```

## Tech Stack

- **React 19** + **TypeScript** — UI framework
- **Vite** — Build tool
- **Markmap** — Mind map rendering (SVG + D3)
- **Zustand** — State management
- **Tailwind CSS 4** — Styling
- **Lucide** — Icons

## License

MIT
