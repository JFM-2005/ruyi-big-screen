import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchDashboardData } from '@/services/dashboardService'
import { logger } from '@/logs/logger'
import type { DashboardData } from '@/types/dashboard'

const REALTIME_INTERVAL_MS = 2000

export const useDashboardStore = defineStore('dashboard', () => {
  const data = ref<DashboardData | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  let timer: ReturnType<typeof setInterval> | null = null

  async function refreshDashboard(): Promise<void> {
    try {
      data.value = await fetchDashboardData()
      error.value = null
    } catch (err) {
      error.value = err instanceof Error ? err.message : '数据加载失败'
      logger.error('Dashboard store refresh failed', err)
    }
  }

  async function loadDashboard(): Promise<void> {
    loading.value = true
    error.value = null

    try {
      await refreshDashboard()
      logger.info('Dashboard store updated')
    } finally {
      loading.value = false
    }
  }

  function startRealtime(): void {
    stopRealtime()
    timer = setInterval(() => {
      void refreshDashboard()
    }, REALTIME_INTERVAL_MS)
    logger.info('Dashboard realtime refresh started', { intervalMs: REALTIME_INTERVAL_MS })
  }

  function stopRealtime(): void {
    if (timer) {
      clearInterval(timer)
      timer = null
      logger.info('Dashboard realtime refresh stopped')
    }
  }

  return {
    data,
    loading,
    error,
    loadDashboard,
    refreshDashboard,
    startRealtime,
    stopRealtime,
  }
})
