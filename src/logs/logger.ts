type LogLevel = 'debug' | 'info' | 'warn' | 'error'

interface LogPayload {
  message: string
  context?: Record<string, unknown>
  error?: unknown
}

type LogTransport = (level: LogLevel, payload: LogPayload) => void

const isDev = import.meta.env.DEV

const consoleTransport: LogTransport = (level, payload) => {
  const prefix = `[RuyiBigScreen][${level.toUpperCase()}]`
  const args: unknown[] = [prefix, payload.message]

  if (payload.context) {
    args.push(payload.context)
  }

  if (payload.error) {
    args.push(payload.error)
  }

  switch (level) {
    case 'debug':
      if (isDev) console.debug(...args)
      break
    case 'info':
      console.info(...args)
      break
    case 'warn':
      console.warn(...args)
      break
    case 'error':
      console.error(...args)
      break
  }
}

const transports: LogTransport[] = [consoleTransport]

/** 预留 Sentry 等外部日志平台接入点 */
export function registerLogTransport(transport: LogTransport): void {
  transports.push(transport)
}

function write(level: LogLevel, payload: LogPayload): void {
  transports.forEach((transport) => transport(level, payload))
}

export const logger = {
  debug(message: string, context?: Record<string, unknown>): void {
    write('debug', { message, context })
  },
  info(message: string, context?: Record<string, unknown>): void {
    write('info', { message, context })
  },
  warn(message: string, context?: Record<string, unknown>): void {
    write('warn', { message, context })
  },
  error(message: string, error?: unknown, context?: Record<string, unknown>): void {
    write('error', { message, error, context })
  },
}
