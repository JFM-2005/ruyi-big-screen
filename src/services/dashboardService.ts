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

export async function fetchDashboardData(): Promise<DashboardData> {
  const mode = isMockMode() ? 'mock' : 'api'
  logger.info('Fetching dashboard data', { mode })

  try {
    const response = await http.get<ApiResponse<DashboardData>>(DASHBOARD_ENDPOINT)
    const { code, message, data } = response.data

    if (code !== 0) {
      throw new Error(message || 'Dashboard API returned error')
    }

    logger.info('Dashboard data loaded successfully', { mode })
    return data
  } catch (error) {
    logger.error('Failed to fetch dashboard data', error, { mode })
    throw error
  }
}
