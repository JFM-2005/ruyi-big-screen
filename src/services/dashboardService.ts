import http from './http'
import { isMockMode } from './dataSource'
import { logger } from '@/logs/logger'
import type { DashboardData } from '@/types/dashboard'

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

const DASHBOARD_ENDPOINT = '/dashboard'

function isApiResponse<T>(payload: unknown): payload is ApiResponse<T> {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    'code' in payload &&
    typeof (payload as ApiResponse<T>).code === 'number' &&
    'data' in payload
  )
}

async function loadLocalMockData(): Promise<DashboardData> {
  const { nextDashboardFrame } = await import('@/mocks/realtimeDashboardSimulator')
  logger.info('Dashboard data loaded from local realtime simulator fallback')
  return nextDashboardFrame()
}

export async function fetchDashboardData(): Promise<DashboardData> {
  const mode = isMockMode() ? 'mock' : 'api'
  logger.info('Fetching dashboard data', { mode })

  try {
    const response = await http.get<ApiResponse<DashboardData>>(DASHBOARD_ENDPOINT)
    const payload = response.data

    if (!isApiResponse<DashboardData>(payload)) {
      if (isMockMode()) {
        logger.warn('Mock API returned invalid payload, using local mock data')
        return loadLocalMockData()
      }
      throw new Error('Dashboard API returned invalid response')
    }

    const { code, message, data } = payload

    if (code !== 0 || !data) {
      if (isMockMode()) {
        logger.warn('Mock API returned non-zero code, using local mock data', { code, message })
        return loadLocalMockData()
      }
      throw new Error(message || 'Dashboard API returned error')
    }

    logger.info('Dashboard data loaded successfully', { mode })
    return data
  } catch (error) {
    if (isMockMode()) {
      logger.warn('Mock HTTP fetch failed, using local mock data', {
        error: error instanceof Error ? error.message : String(error),
      })
      return loadLocalMockData()
    }

    logger.error('Failed to fetch dashboard data', error, { mode })
    throw error
  }
}
