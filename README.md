# DataBigScreen｜数据大屏

教学型纯前端数据可视化大屏项目，帮助初学者从 0 到 1 学习如何搭建一套完整的数据大屏工程。

**仓库地址：** https://github.com/JFM-2005/data-big-screen

## 项目预览

![数据大屏](docs/screenshots/dashboard-1920x1080.png)

1920×1080 指挥大屏布局 · 指挥中心标准蓝 + 深空 HUD 霓虹混合视觉 · 中心数据中枢拓扑图

## 项目简介

DataBigScreen 是一个面向教学的开源数据大屏示例项目。它不依赖真实后端，通过 MSW 与本地 mock 数据模拟业务接口，并支持前端实时数据刷新，让页面看起来像真实监控系统一样持续变化。

适合以下人群：

- 前端初学者，想了解 Vue 3 项目如何组织
- 数据可视化学习者，想练习 ECharts 图表封装
- 需要数据大屏课程案例的老师和学生
- 想了解 mock、service 分层与自动化测试的开发者

## 核心特性

- 1920×1080 大屏布局，自适应缩放，适合课堂演示
- 8 个可视化模块：指标卡、折线趋势、饼图、柱状排名、雷达图、数据中枢、实时动态
- 模拟实时数据刷新，每 2 秒自动更新，各模块按不同频率变化
- MSW 拦截 `/api/dashboard`，mock 与 API 模式可切换
- Service + Pinia 分层，组件不直接读取 mock 文件
- 独立实时模拟器 `realtimeDashboardSimulator.ts`，逻辑清晰、便于讲解
- Vitest 单元测试 + Playwright E2E 测试
- ESLint、Prettier、Stylelint 代码规范
- 自动化截图脚本，一键生成 README 预览图

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3、Vite、TypeScript |
| 图表 | ECharts、vue-echarts |
| 状态与请求 | Pinia、Axios |
| Mock | MSW（Mock Service Worker） |
| 测试 | Vitest、Playwright |
| 代码质量 | ESLint、Prettier、Stylelint |

## 页面内容

大屏页面包含以下模块：

| 区域 | 模块 | 说明 |
|------|------|------|
| 顶部 | 标题与时间 | 大屏标题、当前时间 |
| 第一行 | 核心指标卡片 | 今日访问量、实时订单数、活跃用户数、系统健康度 |
| 左侧 | 访问趋势 | 折线图，展示访问量与订单趋势 |
| 左侧 | 分类占比 | 饼图，展示各业务分类占比 |
| 中心 | 数据中枢 | 拓扑图，展示各业务节点状态 |
| 右侧 | 城市访问排名 | 柱状图，展示城市访问量排名 |
| 右侧 | 能力雷达模型 | 雷达图，展示系统能力维度 |
| 底部 | 实时动态与告警 | 滚动消息列表，模拟系统运行日志 |

## 实时数据模拟

项目已实现前端模拟实时刷新，**不接入真实后端，也不使用 WebSocket**。

刷新机制：

- 页面加载后立即请求一次数据，随后每 2 秒自动刷新
- Pinia store 提供 `startRealtime()` / `stopRealtime()`，离开页面时清理定时器
- MSW handler 与 service 回退均调用 `realtimeDashboardSimulator.nextDashboardFrame()`

各模块变化频率（约值）：

| 模块 | 频率 | 行为 |
|------|------|------|
| 指标卡 | 每 2 秒 | 访问量递增，订单多数递增，用户数小幅波动，健康度 95–99.9 |
| 访问趋势 | 每 2 秒 | 滑动窗口追加新点，保留最近 10 个 |
| 数据中枢 | 每 2 秒 | 节点 value 小幅波动，坐标不变 |
| 实时动态 | 约 4 秒 | 新消息插入列表顶部，最多 8 条 |
| 城市排名 | 约 8 秒 | 访问量递增后重新排序 |
| 分类占比 | 约 12 秒 | 占比微调，总和保持 100 |
| 能力雷达 | 约 30 秒 | 低频小幅变化 |

## 项目结构

```
src/
  app/          # 应用入口
  components/   # 通用 UI 组件（MetricCard、BasePanel 等）
  charts/       # ECharts 图表组件
  views/        # 页面视图
  layouts/      # 布局组件（BigScreenLayout 自适应缩放）
  services/     # 数据访问层（dashboardService、http）
  mocks/        # MSW handler、mock 数据、实时模拟器
  stores/       # Pinia 状态管理
  utils/        # 工具函数（chartTheme 等）
  logs/         # 日志系统
  types/        # TypeScript 类型定义
  tests/        # 单元测试与 E2E 测试
docs/
  screenshots/  # README 预览截图
  提示词/       # 分步开发提示词（教学参考）
scripts/
  capture-dashboard.mjs  # 自动化截图脚本
```

## 快速开始

### 环境要求

- Node.js 18+
- npm 9+

### 安装与启动

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 10001
```

浏览器访问：

```text
http://127.0.0.1:10001/
```

> 项目默认端口为 **10001**（见 `vite.config.ts`），直接运行 `npm run dev` 也会使用该端口。

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（127.0.0.1:10001） |
| `npm run build` | TypeScript 检查 + 生产构建 |
| `npm run preview` | 预览构建产物 |
| `npm run lint` | ESLint + Stylelint 检查 |
| `npm run format` | Prettier 格式化 |
| `npm run test` | Vitest 单元测试 |
| `npm run test:e2e` | Playwright E2E 测试 |
| `npm run test:e2e:ui` | Playwright 可视化调试 |
| `npm run screenshot` | 生成 README 预览截图 |
| `npm run screenshot:dashboard` | 同上（别名） |

## 数据源说明

通过环境变量 `VITE_DATA_SOURCE` 切换数据来源：

| 模式 | 值 | 行为 |
|------|-----|------|
| Mock（默认） | `mock` 或未设置 | MSW 拦截 `/api/dashboard`，返回实时模拟数据；请求失败时回退本地模拟器 |
| API | `api` | 通过 Axios 请求真实后端 |

`.env` 示例：

```env
VITE_DATA_SOURCE=mock
VITE_API_BASE_URL=/api
```

数据流：

```text
DashboardView → dashboardStore → dashboardService
  → mock 模式：HTTP /api/dashboard（MSW 拦截）→ realtimeDashboardSimulator
  → api 模式：HTTP /api/dashboard（真实后端）
```

## 自动化截图

先启动开发服务，再执行截图命令：

```bash
npm run dev
npm run screenshot
```

输出路径：

```text
docs/screenshots/dashboard-1920x1080.png
```

截图规格：1920×1080 视口，等待图表渲染与数据刷新后自动保存。README 项目预览章节引用该文件。

## 测试与质量保障

项目包含以下验证环节：

- **TypeScript**：`vue-tsc` 类型检查（`npm run build` 时执行）
- **ESLint + Stylelint**：`npm run lint`
- **Vitest**：单元测试，覆盖 service 与实时模拟器
- **Playwright E2E**：页面渲染、图表可见性、刷新后无 console error
- **构建验证**：`npm run build` 确保生产构建通过

## 适合学习什么

通过本项目，你可以学习：

- Vue 3 + TypeScript 项目结构与组件拆分
- 1920×1080 数据大屏布局与自适应缩放
- ECharts 图表封装与主题统一
- Mock 数据、MSW、Service 分层设计
- Pinia 状态管理与定时刷新控制
- 前端实时数据模拟的实现思路
- Vitest 单元测试与 Playwright E2E 测试
- 自动化截图与 README 文档维护
- ESLint / Prettier / Stylelint 工程化规范

## 后续计划

- 接入真实 REST API 或 GraphQL 后端
- 增加更多图表组件与布局模板
- 增加明暗主题切换
- 增加视觉回归测试
- 补充 Docker / GitHub Pages 部署示例

## License

[MIT License](LICENSE)
