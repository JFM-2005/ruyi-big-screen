import { http, HttpResponse, delay } from 'msw'
import { nextDashboardFrame } from './realtimeDashboardSimulator'

export const dashboardHandlers = [
  http.get('/api/dashboard', async () => {
    await delay(120)
    return HttpResponse.json({
      code: 0,
      message: 'ok',
      data: nextDashboardFrame(),
    })
  }),
]
