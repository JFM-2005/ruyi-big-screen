import { setupWorker } from 'msw/browser'
import { dashboardHandlers } from './handlers'

export const worker = setupWorker(...dashboardHandlers)

export async function startMockWorker(): Promise<void> {
  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: '/mockServiceWorker.js',
    },
  })
}
