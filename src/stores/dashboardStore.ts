import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchDashboardData } from '@/services/dashboardService'
import { logger } from '@/logs/logger'
import type { DashboardData } from '@/types/dashboard'

export const useDashboardStore = defineStore('dashboard', () => {
  const data = ref<DashboardData | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function loadDashboard(): Promise<void> {
    loading.value = true
    error.value = null

    try {
      data.value = await fetchDashboardData()
      logger.info('Dashboard store updated')
    } catch (err) {
      error.value = err instanceof Error ? err.message : '数据加载失败'
      logger.error('Dashboard store load failed', err)
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    error,
    loadDashboard,
  }
})
