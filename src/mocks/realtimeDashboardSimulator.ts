import { dashboardMockData } from './dashboardMock'
import type {
  ActivityItem,
  CategoryItem,
  DashboardData,
  HubNode,
  MetricItem,
  TrendPoint,
} from '@/types/dashboard'

const TREND_WINDOW_SIZE = 10
const ACTIVITY_MAX = 8
const ACTIVITY_MIN = 5

const ACTIVITY_MESSAGES: Record<'info' | 'success' | 'warning' | 'error', string[]> = {
  info: [
    '北京学习中心完成新一轮访问数据同步',
    '可视化案例库同步 12 条练习记录',
    '教师端发布新的课堂任务',
    '数据质量巡检通过，异常值已自动标记',
    '问答互动区新增高频问题聚类结果',
  ],
  success: [
    '学员端新增一批项目实战提交',
    '课程学习节点数据同步完成，延迟 12ms',
    '项目实战模块访问量稳步提升',
    '数据中枢自动扩容完成，新增 2 个计算节点',
  ],
  warning: [
    '华东节点接口延迟轻微升高，已切换备用通道',
    '告警中心发现轻微波动，正在持续观察',
    '问答互动节点响应压力上升，请关注',
    '教师端缓存命中率略有下降',
  ],
  error: [
    '数据同步任务失败，已自动重试',
    '华东节点短暂不可用，已触发熔断',
    '告警中心检测到异常峰值，请人工复核',
  ],
}

let frame = 0
let state: DashboardData = createInitialState()

function createInitialState(): DashboardData {
  return structuredClone({
    ...dashboardMockData,
    updatedAt: new Date().toISOString(),
  })
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

function formatClock(date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${hours}:${minutes}:${seconds}`
}

function formatShortTime(date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

function findMetric(key: string): MetricItem {
  const metric = state.metrics.find((item) => item.key === key)
  if (!metric) throw new Error(`Metric not found: ${key}`)
  return metric
}

function updateMetricTrend(metric: MetricItem, delta: number): void {
  const base = Math.max(Math.abs(metric.value - delta), 1)
  metric.trend = round1(clamp((delta / base) * 100, -5, 15))
}

function updateSummaryMetrics(): void {
  const visits = findMetric('visits')
  const visitDelta = randomInt(20, 300)
  visits.value += visitDelta
  updateMetricTrend(visits, visitDelta)

  const orders = findMetric('orders')
  const orderDelta =
    Math.random() < 0.85 ? randomInt(0, 80) : -randomInt(1, Math.min(15, orders.value))
  orders.value = Math.max(0, orders.value + orderDelta)
  updateMetricTrend(orders, orderDelta)

  const users = findMetric('users')
  const userRatio = 1 + randomInt(-300, 300) / 10000
  users.value = Math.max(1, Math.round(users.value * userRatio))
  updateMetricTrend(users, users.value * (userRatio - 1))

  const health = findMetric('health')
  const healthDelta = randomInt(-8, 6) / 10
  health.value = round1(clamp(health.value + healthDelta, 95, 99.9))
  updateMetricTrend(health, healthDelta)
}

function updateTrendWindow(): void {
  const visits = findMetric('visits')
  const orders = findMetric('orders')
  const lastPoint = state.trend.at(-1)
  const visitValue = Math.max(
    800,
    Math.round((lastPoint?.value ?? visits.value / 12) * (0.92 + Math.random() * 0.16)),
  )
  const orderValue = Math.max(
    40,
    Math.round((lastPoint?.orders ?? orders.value / 20) * (0.9 + Math.random() * 0.2)),
  )

  const nextPoint: TrendPoint = {
    time: formatShortTime(),
    value: visitValue,
    orders: orderValue,
  }

  state.trend = [...state.trend, nextPoint].slice(-TREND_WINDOW_SIZE)
}

function pickActivityLevel(): ActivityItem['level'] {
  const roll = Math.random()
  if (roll < 0.08) return 'error'
  if (roll < 0.2) return 'warning'
  if (roll < 0.55) return 'success'
  return 'info'
}

function createRealtimeActivity(): ActivityItem {
  const level = pickActivityLevel()
  const pool = ACTIVITY_MESSAGES[level]
  const message = pool[randomInt(0, pool.length - 1)] ?? pool[0] ?? '系统运行正常'

  return {
    id: `activity-${Date.now()}-${randomInt(1000, 9999)}`,
    time: formatClock(),
    level,
    message,
  }
}

function updateActivities(): void {
  state.activities = [createRealtimeActivity(), ...state.activities].slice(0, ACTIVITY_MAX)

  if (state.activities.length < ACTIVITY_MIN && dashboardMockData.activities.length > 0) {
    state.activities = [...state.activities, ...dashboardMockData.activities].slice(0, ACTIVITY_MIN)
  }
}

function resolveHubStatus(value: number): HubNode['status'] {
  if (value >= 70) return 'good'
  if (value >= 55) return 'warning'
  return 'danger'
}

function updateHubNodes(): void {
  state.hubNodes = state.hubNodes.map((node) => {
    const value = clamp(node.value + randomInt(-4, 5), 40, 100)
    const status = resolveHubStatus(value)
    return {
      ...node,
      value,
      status,
      description: node.description,
    }
  })
}

function updateRanking(): void {
  state.ranking = state.ranking
    .map((item) => ({
      ...item,
      value: item.value + randomInt(10, 120),
    }))
    .sort((a, b) => b.value - a.value)
}

function updateCategories(): void {
  const categories = state.categories.map((item) => ({ ...item }))
  const increaseIndex = randomInt(0, categories.length - 1)
  let decreaseIndex = randomInt(0, categories.length - 1)
  while (decreaseIndex === increaseIndex) {
    decreaseIndex = randomInt(0, categories.length - 1)
  }

  const shift = randomInt(1, 3)
  categories[increaseIndex].value += shift
  categories[decreaseIndex].value = Math.max(1, categories[decreaseIndex].value - shift)

  normalizeCategories(categories)
  state.categories = categories
}

function normalizeCategories(categories: CategoryItem[]): void {
  const total = categories.reduce((sum, item) => sum + item.value, 0)
  if (total === 0) return

  const normalized = categories.map((item) => ({
    ...item,
    value: Math.max(1, Math.round((item.value / total) * 100)),
  }))

  let diff = 100 - normalized.reduce((sum, item) => sum + item.value, 0)
  let index = 0
  while (diff !== 0 && normalized.length > 0) {
    const target = normalized[index % normalized.length]
    if (diff > 0) {
      target.value += 1
      diff -= 1
    } else if (target.value > 1) {
      target.value -= 1
      diff += 1
    }
    index += 1
    if (index > 100) break
  }

  state.categories = normalized
}

function updateRadar(): void {
  state.radar = state.radar.map((item) => ({
    ...item,
    value: clamp(item.value + randomInt(-2, 3), 60, 100),
  }))
}

export function resetRealtimeSimulator(): void {
  frame = 0
  state = createInitialState()
}

export function nextDashboardFrame(): DashboardData {
  frame += 1

  updateSummaryMetrics()
  updateTrendWindow()
  updateHubNodes()

  if (frame % 2 === 0) {
    updateActivities()
  }

  if (frame % 4 === 0) {
    updateRanking()
  }

  if (frame % 6 === 0) {
    updateCategories()
  }

  if (frame % 15 === 0) {
    updateRadar()
  }

  state.updatedAt = new Date().toISOString()
  return structuredClone(state)
}

export function getRealtimeDashboardData(): DashboardData {
  return structuredClone(state)
}

/** Exposed for unit tests */
export const __testing__ = {
  resetRealtimeSimulator,
  getFrame: () => frame,
}
