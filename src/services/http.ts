import axios from 'axios'
import { logger } from '@/logs/logger'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
})

http.interceptors.request.use(
  (config) => {
    logger.debug('HTTP request', {
      method: config.method,
      url: config.url,
    })
    return config
  },
  (error) => {
    logger.error('HTTP request error', error)
    return Promise.reject(error)
  },
)

http.interceptors.response.use(
  (response) => {
    logger.debug('HTTP response', {
      url: response.config.url,
      status: response.status,
    })
    return response
  },
  (error) => {
    logger.error('HTTP response error', error)
    return Promise.reject(error)
  },
)

export default http
