import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { logger } from '@/logs/logger'
import { isMockMode } from '@/services/dataSource'
import '@/assets/global.css'

async function bootstrap(): Promise<void> {
  logger.info('DataBigScreen starting...', {
    mode: import.meta.env.MODE,
    dataSource: import.meta.env.VITE_DATA_SOURCE,
  })

  if (isMockMode()) {
    const { startMockWorker } = await import('@/mocks/browser')
    await startMockWorker()
    logger.info('MSW mock worker started')
  }

  const app = createApp(App)
  app.use(createPinia())
  app.mount('#app')

  logger.info('DataBigScreen mounted')
}

bootstrap().catch((error) => {
  logger.error('Failed to bootstrap application', error)
})
