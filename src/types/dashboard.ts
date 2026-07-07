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
  orders?: number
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

export interface HubNode {
  id: string
  name: string
  value: number
  coord: [number, number]
  status: 'good' | 'warning' | 'danger'
  description: string
}

export interface ActivityItem {
  id: string
  time: string
  level: 'info' | 'warning' | 'error' | 'success'
  message: string
}

export interface DashboardData {
  updatedAt: string
  metrics: MetricItem[]
  trend: TrendPoint[]
  categories: CategoryItem[]
  ranking: RankingItem[]
  radar: RadarItem[]
  hubNodes: HubNode[]
  activities: ActivityItem[]
}
