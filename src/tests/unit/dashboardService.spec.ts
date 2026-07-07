import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchDashboardData } from '@/services/dashboardService'
import { dashboardMockData } from '@/mocks/dashboardMock'

vi.mock('@/services/dataSource', () => ({
  isMockMode: vi.fn(() => true),
  isApiMode: vi.fn(() => false),
  getDataSourceMode: vi.fn(() => 'mock' as const),
}))

vi.mock('@/services/http', () => ({
  default: {
    get: vi.fn(async () => ({
      data: {
        code: 0,
        message: 'ok',
        data: dashboardMockData,
      },
    })),
  },
}))

describe('dashboardService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should return dashboard data in mock mode', async () => {
    const data = await fetchDashboardData()

    expect(data).toBeDefined()
    expect(data.metrics).toHaveLength(4)
    expect(data.trend.length).toBeGreaterThan(0)
    expect(data.categories.length).toBeGreaterThan(0)
    expect(data.ranking.length).toBeGreaterThan(0)
    expect(data.radar.length).toBeGreaterThan(0)
    expect(data.hubNodes.length).toBeGreaterThan(0)
    expect(data.activities.length).toBeGreaterThan(0)
    expect(data.metrics[0]?.label).toBe('今日访问量')
  })
})
