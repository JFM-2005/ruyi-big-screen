# 如意数据大屏 RuyiBigScreen

教学型纯前端数据可视化大屏项目，帮助初学者从 0 到 1 学习数据大屏开发。

**仓库地址：** https://github.com/JFM-2005/ruyi-big-screen

## 技术栈

- Vue 3 + Vite + TypeScript
- ECharts + vue-echarts
- Pinia + Axios
- MSW（Mock Service Worker）
- Vitest + Playwright
- ESLint + Prettier + Stylelint

## 快速开始

```bash
npm install
npm run dev
```

浏览器访问：http://localhost:5173/

## 脚本命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产构建 |
| `npm run preview` | 预览构建产物 |
| `npm run lint` | ESLint + Stylelint 检查 |
| `npm run format` | Prettier 格式化 |
| `npm run test` | 单元测试 |
| `npm run test:e2e` | E2E 测试 |

## 数据源切换

通过环境变量 `VITE_DATA_SOURCE` 控制：

- `mock`（默认）：使用 MSW 拦截 `/api/dashboard` 返回 mock 数据
- `api`：通过 Axios 请求真实后端 API

```env
VITE_DATA_SOURCE=mock
VITE_API_BASE_URL=/api
```

## 项目结构

```
src/
  app/          # 应用入口
  components/   # 通用 UI 组件
  charts/       # ECharts 图表组件
  views/        # 页面视图
  layouts/      # 布局组件
  services/     # 数据访问层
  mocks/        # MSW mock 数据与处理器
  stores/       # Pinia 状态管理
  utils/        # 工具函数
  logs/         # 日志系统
  types/        # TypeScript 类型定义
  tests/        # 单元测试与 E2E 测试
```

## 架构说明

- 组件不直接读取 mock 文件，统一通过 `services/dashboardService.ts` 获取数据
- 日志系统位于 `logs/logger.ts`，支持 info/warn/error/debug，可扩展接入 Sentry
- 大屏基于 1920×1080 设计，通过 `BigScreenLayout` 自适应缩放
