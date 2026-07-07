import { setupWorker } from 'msw/browser'
import { logger } from '@/logs/logger'
import { dashboardHandlers } from './handlers'

export const worker = setupWorker(...dashboardHandlers)

export async function startMockWorker(): Promise<void> {
  try {
    await worker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: '/mockServiceWorker.js',
      },
    })
  } catch (error) {
    logger.warn('MSW worker failed to start, mock data will use local fallback', {
      error: error instanceof Error ? error.message : String(error),
    })
  }
}
