export interface MetricItem {
  key: string
  label: string
  value: number
  unit: string
  trend: number
  icon: string
}

export interface TrendPoint {
  time: string
  value: number
}

export interface CategoryItem {
  name: string
  value: number
}

export interface RankingItem {
  city: string
  value: number
}

export interface RadarItem {
  name: string
  value: number
}

export interface MapPoint {
  name: string
  value: number
  lng: number
  lat: number
}

export interface ActivityItem {
  id: string
  time: string
  level: 'info' | 'warning' | 'error' | 'success'
  message: string
}

export interface DashboardData {
  metrics: MetricItem[]
  trend: TrendPoint[]
  categories: CategoryItem[]
  ranking: RankingItem[]
  radar: RadarItem[]
  mapPoints: MapPoint[]
  activities: ActivityItem[]
}
