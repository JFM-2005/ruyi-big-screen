export type DataSourceMode = 'mock' | 'api'

export function getDataSourceMode(): DataSourceMode {
  const mode = import.meta.env.VITE_DATA_SOURCE
  return mode === 'api' ? 'api' : 'mock'
}

export function isMockMode(): boolean {
  return getDataSourceMode() === 'mock'
}

export function isApiMode(): boolean {
  return getDataSourceMode() === 'api'
}
