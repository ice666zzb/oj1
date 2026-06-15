# CLAUDE.md

此文件为 Claude Code（claude.ai/code）在本仓库中工作时提供指导。

## 常用命令

```bash
npm run dev       # 启动开发服务器 (http://localhost:5173)
npm run build     # TypeScript 类型检查 + 生产构建
npm run preview   # 预览生产构建
npx tsc --noEmit  # 仅 TypeScript 类型检查
```

## 架构概览

深色中式古风待办单页应用 —— React 18 + TypeScript + Vite，无外部 UI 库。

### 数据流

所有状态通过自定义 hooks 集中在 `App.tsx` 管理，以 props 向下传递（不使用 Context）：

| Hook | 职责 |
|------|------|
| `useTasks` | 任务增删改查、localStorage 持久化、统计计算。所有变更操作经由此 hook。 |
| `useFilter` | 从完整任务列表中派生筛选/排序后的数组 |
| `useMood` | 心境状态（晴雨风雪雾雷），持久化至 localStorage |
| `useConfetti` | 管理完成动画的金箔粒子状态 |

### 核心类型（`src/types/index.ts`）

- `Task` — id, title, note, color（六色分类）, due, priority, starred, done
- `TaskFormData` — 创建/更新时使用的字段子集
- `SubtaskItem` / `BreakdownResult` — AI 拆解返回的数据结构
- `CategoryColor` — `'vermillion'`（朱砂）| `'indigo'`（藏蓝）| `'celadon'`（青瓷）| `'gold'`（鎏金）| `'sandalwood'`（紫檀）| `'sienna'`（赭石）

### 样式策略

所有样式集中在 `src/App.css`（组件样式）+ `src/styles/global.css`（CSS 自定义属性、body 背景、字体、关键帧动画）。**不使用 CSS Modules** —— 设计大量依赖伪元素（`::before`/`::after`）、`nth-child` 选择器和全局 CSS 变量，作用域隔离后会失效。动态颜色值使用内联 `style` 属性，其余均为静态 CSS。

### AI 智能拆解功能

`SmartBreakdown` 组件调用 DeepSeek API（`deepseek-chat` 模型）将任务描述拆解为子任务：

- API Key：`.env` 文件 → `VITE_DEEPSEEK_API_KEY`（通过 `import.meta.env` 读取）
- 工具函数：`src/utils/deepseekApi.ts` — 构造 Prompt 要求返回结构化 JSON，解析响应（兼容 ````json``` 包裹格式）
- 交互流程：用户输入描述 → 点击「策划分」→ Loading（研墨中...）→ 子任务预览（复选框选择）→ 点击「收入囊中」通过 `batchAddTasks` 批量添加

### 关键组件职责

- `AddPanel` — 表单（新增/编辑模式）、颜色选择器、SmartBreakdown 集成。编辑时使用 ref 滚动至视图。
- `TaskCard` — 单条任务行，含分类色条、优先级/截止日标签、已完成「已毕」印章标记
- `HeaderCard` — 朱砂印章装饰、日期、每日古诗词、心境选择器、统计卡片行
- `ConfettiContainer` — React portal 渲染至 `document.body`，使用 `goldFall` CSS 动画展示金箔飘落
### 其他
每次回答问题前都叫我zb老师