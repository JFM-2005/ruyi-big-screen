import { describe, it, expect, beforeEach } from 'vitest'
import {
  nextDashboardFrame,
  resetRealtimeSimulator,
  __testing__,
} from '@/mocks/realtimeDashboardSimulator'

describe('realtimeDashboardSimulator', () => {
  beforeEach(() => {
    resetRealtimeSimulator()
  })

  it('should return dashboard data with updatedAt', () => {
    const data = nextDashboardFrame()
    expect(data.updatedAt).toBeTruthy()
    expect(data.metrics).toHaveLength(4)
  })

  it('should change data between consecutive frames', () => {
    const first = nextDashboardFrame()
    const second = nextDashboardFrame()

    const metricsChanged = second.metrics.some(
      (metric, index) => metric.value !== first.metrics[index]?.value,
    )
    const trendChanged =
      second.trend.length !== first.trend.length ||
      second.trend.at(-1)?.value !== first.trend.at(-1)?.value

    expect(metricsChanged || trendChanged).toBe(true)
  })

  it('should keep trend window within reasonable range', () => {
    for (let i = 0; i < 12; i += 1) {
      nextDashboardFrame()
    }

    const data = nextDashboardFrame()
    expect(data.trend.length).toBeGreaterThanOrEqual(8)
    expect(data.trend.length).toBeLessThanOrEqual(10)
  })

  it('should keep activities within max length', () => {
    for (let i = 0; i < 10; i += 1) {
      nextDashboardFrame()
    }

    const data = nextDashboardFrame()
    expect(data.activities.length).toBeLessThanOrEqual(8)
    expect(data.activities.length).toBeGreaterThanOrEqual(5)
  })

  it('should keep categories total at 100', () => {
    for (let i = 0; i < 8; i += 1) {
      nextDashboardFrame()
    }

    const total = nextDashboardFrame().categories.reduce((sum, item) => sum + item.value, 0)
    expect(total).toBe(100)
  })

  it('should keep hub node values within range', () => {
    for (let i = 0; i < 6; i += 1) {
      nextDashboardFrame()
    }

    const data = nextDashboardFrame()
    data.hubNodes.forEach((node) => {
      expect(node.value).toBeGreaterThanOrEqual(40)
      expect(node.value).toBeLessThanOrEqual(100)
    })
  })

  it('should increase frame counter on each call', () => {
    expect(__testing__.getFrame()).toBe(0)
    nextDashboardFrame()
    nextDashboardFrame()
    expect(__testing__.getFrame()).toBe(2)
  })
})
