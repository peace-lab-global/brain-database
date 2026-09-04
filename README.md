<p align="center">
  <img src="web/public/favicon.svg" width="80" height="80" alt="FightBrain Logo">
  <br>
  <strong>FightBrain</strong>
</p>

<p align="center">
  面向职场人士的脑科学科普与应用平台<br>
  Brain science corpus and AI mind map platform for working professionals.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.9-blue" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-8-purple" alt="Vite">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License">
</p>

---

## 它是什么

**FightBrain** 把"脑科学硬核内容"和"AI 思维工具"绑在了一起：

- **72 张知识卡片** — 覆盖 11 个脑科学领域（含 2025-2026 新增的神经递质全景、血脑屏障、神经胶质、HPA 轴、神经发生、神经炎症、神经成像、神经神话破除、运动/营养与脑、ADHD/AD/PTSD 病理锚点、脑间耦合等），每张都带学术引用（中英双语）
- **6 条学习路径** — 按目标串好的卡片序列（如"压力管理大师""高效能"）
- **6 套模板** — 决策、复盘、SOP 写作等高频场景
- **4 套 AI 操作** — 通用动作（展开/精炼/整理/总结/发散）+ 脑科学专属（解读/实践/自测题）
- **4 种平台模式** — 脑科学百科、思维导图、专注训练、脑力测评

不是一个普通的"AI 脑图工具"——它是**有内容底蕴的脑图工具**。

---

## 项目结构

```
brain-database/
├── fundamentals/         # 🧠 大脑基础       25 cards（含 17 张 2025-2026 新增）
├── attention/            # 🎯 注意力管理       5 cards
├── memory/               # 💾 记忆技巧         5 cards
├── decision/             # ⚖️ 决策优化         6 cards
├── creativity/           # 💡 创造力激发       4 cards
├── emotion/              # 💚 情绪管理         4 cards
├── stress/               # 🌊 压力管理         4 cards
├── sleep/                # 🌙 睡眠与大脑       4 cards
├── learning/             # 📖 学习科学         6 cards
├── collaboration/        # 🤝 团队脑科学       5 cards
├── pathology/            # 🏥 神经病理锚点     3 cards (ADHD/AD/PTSD)
│
├── learning-paths/       # 🚀 学习路径         6 paths
├── templates/            # 📋 脑科学模板       6 templates
├── prompts/              # 🤖 AI Prompt 系统    6 prompts
│
├── schema.md             # 数据模型说明
├── corpus/               # 生成的 JSON 索引（.md → JSON）
├── scripts/              # 构建脚本（build-corpus：.md → corpus JSON + web/src/data/brainKnowledge.ts）
│
├── web/                  # Web UI（React 19 + Vite 8 + Markmap）
│   ├── src/
│   │   ├── components/
│   │   │   ├── BrainPedia/     # 脑科学百科
│   │   │   ├── MindMap/        # 思维导图画布 + 搜索 + 会话历史 + 模板
│   │   │   ├── FocusTraining/  # 专注训练
│   │   │   ├── BrainAssess/    # 脑力测评
│   │   │   ├── NodeActions/    # 右键 AI 菜单
│   │   │   ├── Settings/       # 设置 + 导出
│   │   │   └── Toolbar/        # 顶部工具栏 + 键盘快捷键
│   │   ├── store/        # Zustand 状态（撤销/重做 50 步）
│   │   ├── services/     # LLM 客户端（OpenAI 兼容 + Ollama 本地）
│   │   ├── hooks/        # Markmap 生命周期
│   │   ├── utils/        # 树结构工具 + prompt 模板
│   │   └── types/        # TypeScript 类型
│   ├── e2e/              # Playwright 烟雾测试
│   └── public/           # 静态资源 + PWA manifest
│
├── package.json          # Monorepo 编排（workspaces: [web]）
└── README.md
```

每个领域目录包含：
- `_index.md` — 领域概述
- `{card-id}.md` — 知识卡片（含 YAML frontmatter 元数据 + 中英正文）

---

## Quick Start

```bash
# 1. 装依赖（根目录 npm install 即可，workspaces 会自动装 web/）
npm install

# 2. 启动开发服务器
npm run dev          # → http://localhost:5173

# 3. 从 .md 重新生成 corpus JSON + 前端数据（修改了卡片后跑）
npm run build:corpus

# 4. 生产构建
npm run build        # → web/dist/

# 5. 跑测试
cd web && npm test
```

**第一次跑**记得在网页右上角点 ⚙️ Settings 配 LLM：

| 预设 | Base URL | 备注 |
|------|----------|------|
| **Kimi K2.5** | `https://api.moonshot.cn/v1` | 国内可用 |
| **OpenAI GPT-4o** | `https://api.openai.com/v1` | 海外 |
| **Ollama（本地）** | `http://localhost:11434/v1` | 无需 API Key |
| 自定义 | 任意 OpenAI 兼容端点 | 填 Base URL + Key |

API Key 只存在浏览器 localStorage，不上云。

---

## 平台模式

| 模式 | 说明 |
|------|------|
| 🧠 **脑科学百科**（BrainPedia） | 左侧卡片浏览 + 右侧导图联动；点卡片看详情，导图自动定位关联节点 |
| 🗺️ **思维导图**（MindMap） | 沉浸式全屏导图，AI 扩展开启头脑风暴 |
| ⏱️ **专注训练**（Focus） | 基于神经科学的番茄钟，附专注度自评 |
| 🧪 **脑力测评**（Assessment） | 工作记忆 / 注意力 / 决策倾向自测 |

---

## AI 操作

通用（思维导图右键菜单）：

| Action | 说明 |
|--------|------|
| **Expand** | 给当前节点生成子主题 |
| **Refine** | 优化文字表述 |
| **Reorganize** | 合并 / 排序 / 重分类子节点 |
| **Summarize** | 把子树压成精炼摘要 |
| **Brainstorm** | 自由联想发散 |

脑科学专属（知识卡片侧栏）：

| Action | 说明 |
|--------|------|
| **Explain** | 从脑科学角度解读当前主题 |
| **Apply** | 生成脑科学实践建议 |
| **Quiz** | 出几道自测题巩固知识 |

支持流式响应 + 取消（点 streaming 卡片上的 ⏹ 按钮）。配置 Ollama 后无需 API Key 即可用。

---

## 内容格式示例

```yaml
---
id: fund-prefrontal
domain: fundamentals
title: "前额叶皮层：你的CEO"
titleEn: "Prefrontal Cortex: Your Inner CEO"
difficulty: beginner
icon: "🎓"
relatedCards: [fund-amygdala, stress-response, emo-cognitive-reappraisal]
---

# 🎓 前额叶皮层：你的CEO

## 核心概念
...

> PFC handles executive functions: decision-making, planning, and self-control
## Core Concepts
...
```

各领域 `.md` 文件是唯一内容真源。修改 `.md` → 跑 `npm run build:corpus` → 同时产出 `corpus/` JSON 索引和 `web/src/data/brainKnowledge.ts`（前端直接 import 的卡片数据，自动生成、勿手改）→ 前端重新构建即可看到新内容。构建时会对卡片做 schema 校验（域枚举、必填字段、难度取值），校验失败则拒绝写入并以非零码退出。

---

## Tech Stack

- **React 19** + **TypeScript 5.9**（strict + noUnused\*）
- **Vite 8** — 构建
- **Markmap** — 思维导图渲染（SVG + D3）
- **Zustand 5** — 状态管理（撤销/重做 + localStorage 持久化）
- **Tailwind CSS 4** — 样式
- **Lucide React** — 图标
- **Vitest 4** + **Playwright** — 单元 / E2E 测试
- **idb** — IndexedDB（本地优先存储）

---

## Roadmap

- ✅ Phase 1-7：基础功能 + Bug 修复 + UX 打磨 + 测试覆盖（51 项全部完成）
- ✅ Phase 8 部分：Ollama 本地 AI、性能优化、附件、Immer、撤销/重做重构
- ⏳ Phase 8 待办：CRDTs + IndexedDB 协同、云同步、VS Code 插件、插件市场、Open API

详细见 `web/DEVELOPMENT.md`。

---

## 2026 Updates

### 第一轮（7-26 ~ 7-31）：2025-2026 前沿神经科学

5 张高质量知识卡片，覆盖职场脑科学的前沿议题：

| 卡片 ID | 域 | 主题 | 难度 |
|---------|------|------|------|
| `fund-predictive-processing` | 大脑基础 | 预测处理 / 主动推断理论（Karl Friston框架） | 进阶 |
| `fund-gut-brain-axis` | 大脑基础 | 肠脑轴与认知表现——"第二个大脑"的神经科学 | 中级 |
| `learn-ai-augmented-learning` | 学习科学 | AI辅助学习对记忆巩固的重塑与风险 | 中级 |
| `collab-social-baseline` | 团队脑科学 | 社会基线理论——远程工作的隐性认知代价 | 中级 |
| `dec-interoception` | 决策优化 | 内感受与决策——身体信号如何塑造每个决定 | 进阶 |

### 第二轮（8-4）：从"脑科学 + 神经内外科"最高标准系统化扩建

**新增 21 张**深度卡片，按"地基层 → 应用层 → 病理层 → 协作层"递进：

**神经化学地基层**（6 张）：神经递质全景 / GABA / 谷氨酸 / 血清素 / 乙酰胆碱 / 去甲肾上腺素
**结构与系统地基层**（4 张）：神经胶质 / 血脑屏障 / HPA 轴 / 成人神经发生
**网络与系统层**（3 张）：三网络模型（DMN/CEN/SN）/ 神经炎症 / 昼夜节律分子机制
**方法学 + 批判性思维层**（2 张）：神经成像方法学 / 神经神话破除
**跨域健康应用层**（2 张）：运动与脑 / 营养与脑
**神经病理锚点（新领域 `pathology`）**（3 张）：ADHD / 阿尔茨海默早期 / PTSD
**协作高阶层**（1 张）：脑间耦合 Hyperscanning

**关键研究亮点**：
- 2017 诺奖（Hall, Rosbash, Young）：分子时钟机制
- 2023 NEJM Lecanemab 首个 AD 阳性 DMT RCT
- 2017 PNAS 神经科学 1000 个脑 MRI 形态参考
- 2014 诺奖 STED/PALM 超分辨显微镜
- 2017 诺奖 PET-MRI 多模态融合
- 2020s NLRP3 炎症小体在抑郁/AD 中的核心地位
- 2022 ENIGMA 大规模脑结构 GWAS（50+ 万人）

每张卡片按"最高标准"质量：循证医学引用、标注研究方法局限、区分基础/临床研究、引用经典教科书 + 近期权威综述。

---

## License

MIT
