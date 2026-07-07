import { http, HttpResponse, delay } from 'msw'
import { dashboardMockData } from './dashboardMock'

export const dashboardHandlers = [
  http.get('/api/dashboard', async () => {
    await delay(300)
    return HttpResponse.json({
      code: 0,
      message: 'ok',
      data: dashboardMockData,
    })
  }),
]
