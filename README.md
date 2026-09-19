# 墨韵 · 待办手账

> 深色中式古风待办单页应用 —— 以水墨、朱砂、印章为视觉语言，重写待办清单这件小事。

React 18 + TypeScript + Vite 构建，**零外部 UI 库**，全部交互与视觉均为手写实现。

---

## 功能特性

| 特性 | 说明 |
|---|---|
| 古风六色分类 | 朱砂 / 藏蓝 / 青瓷 / 鎏金 / 紫檀 / 赭石，任务卡片以分类色条区分 |
| 六态心境系统 | 晴 / 雨 / 风 / 雪 / 雾 / 雷，记录当日心境并独立持久化 |
| AI 智能拆解 | 接入 DeepSeek API，一句描述自动拆解为 3–6 条子任务，勾选后批量收入清单 |
| 金箔飘落动画 | 任务完成时以 React Portal 渲染金箔粒子，`goldFall` CSS 关键帧驱动 |
| 每日古诗词 | 基于日期哈希从诗词库稳定选取，同日刷新不变 |
| 朱砂印章 | 已完成任务以「已毕」印章标记，纯 CSS 伪元素实现 |
| 本地持久化 | 任务与心境双轨存入 `localStorage`，无需后端 |

任务支持星标置顶、优先级（紧急 / 日常 / 闲暇）、截止日期（含「今日截止」「已逾期」相对文案）、备注、编辑与筛选（全部 / 待办 / 已毕）。

---

## 快速开始

```bash
npm install
npm run dev      # http://localhost:5173
```

### 配置 AI 拆解（可选）

AI 拆解功能需要 DeepSeek API Key：

```bash
cp .env.example .env
# 编辑 .env，填入 VITE_DEEPSEEK_API_KEY=sk-your-key
```

> **不配置 Key 也能完整使用其余全部功能**，仅「策划分」按钮会提示未配置。

### 其他命令

```bash
npm run build     # TypeScript 类型检查 + 生产构建
npm run preview   # 预览生产构建
npx tsc --noEmit  # 仅类型检查
```

---

## 项目结构

```
src/
├── App.tsx                 # 根组件：集中组装 hooks，向下传递 props
├── components/
│   ├── Planner.tsx         # 布局容器 + 水墨笔触装饰
│   ├── HeaderCard.tsx      # 印章 / 日期 / 每日诗词 / 心境选择 / 统计
│   │   ├── SealStamp.tsx       # 朱砂印章
│   │   ├── MoodPicker.tsx      # 六态心境选择器
│   │   └── StatsRow.tsx        # 统计卡片行
│   ├── AddPanel.tsx        # 表单（新增 / 编辑双模式）
│   │   ├── ColorPicker.tsx     # 六色分类选择器
│   │   └── SmartBreakdown.tsx  # AI 任务拆解交互
│   ├── TaskPanel.tsx       # 清单容器 + 筛选 + 空态
│   │   ├── FilterTabs.tsx      # 筛选标签页
│   │   ├── TaskCard.tsx        # 单条任务行
│   │   └── EmptyState.tsx      # 空状态提示
│   └── ConfettiContainer.tsx   # 金箔动画（Portal 渲染至 body）
├── hooks/                  # 状态管理中枢
│   ├── useTasks.ts             # 任务增删改查、localStorage 持久化、统计计算
│   ├── useFilter.ts            # 从完整列表派生筛选 / 排序结果
│   ├── useMood.ts              # 心境状态与持久化
│   └── useConfetti.ts          # 金箔粒子生命周期
├── utils/
│   ├── deepseekApi.ts      # DeepSeek 调用与结构化 JSON 解析
│   ├── dateUtils.ts        # 日期格式化、截止日相对文案
│   └── quoteUtils.ts       # 每日诗词选取
├── constants/index.ts      # 配色、心情、诗词、优先级等静态配置
├── types/index.ts          # 全局类型定义
├── styles/global.css       # CSS 自定义属性、字体、全局关键帧
└── App.css                 # 组件样式
```

---

## 架构说明

### 状态管理：集中式自定义 Hook

所有状态收敛在 `App.tsx`，经由 4 个自定义 Hook 管理，**以 props 单向向下传递，不使用 Context**：

- `useTasks` —— 唯一的任务写入口，所有变更操作（增删改查 / 星标 / 完成 / 批量添加）都经由它，并在 `useEffect` 中统一同步至 `localStorage`
- `useFilter` —— 纯派生逻辑，从完整任务列表计算筛选与排序结果（星标优先 → 未完成在前 → 最新在前），不持有源状态
- `useMood` / `useConfetti` —— 心境状态与动画粒子，各自独立

这样拆分的收益是：业务规则集中在 `useTasks` 一处，展示组件保持无状态、可预测。

### 样式策略

样式集中在 `App.css` 与 `styles/global.css`，**刻意不使用 CSS Modules**。

设计大量依赖 `::before` / `::after` 伪元素、「已毕」印章的叠加效果、`nth-child` 选择器与全局 CSS 变量，作用域隔离会使这些技巧失效。因此采用「全局 CSS + 语义化 BEM 类名」的方案，动态颜色值（如分类色条）走内联 `style`，其余一律静态 CSS。

### AI 拆解实现

`utils/deepseekApi.ts` 构造系统 Prompt 要求模型**只返回 JSON**，并对响应做容错解析——兼容被 ` ```json ``` ` 包裹的情况，再从文本中提取 JSON 对象。失败路径细分了「未配置 Key」「请求失败」「JSON 解析失败」三类错误，分别向用户给出可操作的提示。
