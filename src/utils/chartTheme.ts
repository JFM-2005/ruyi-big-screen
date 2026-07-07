/** ① 指挥中心 + ② HUD 霓虹 混合图表主题 */
export const chartTheme = {
  tooltipBg: 'rgba(5, 10, 20, 0.94)',
  tooltipBorder: '#00D4FF',
  tooltipText: '#E8F4FF',
  axisLabel: 'rgba(168, 196, 224, 0.68)',
  splitLine: 'rgba(0, 212, 255, 0.08)',
  axisLine: 'rgba(0, 212, 255, 0.22)',
  primary: '#00D4FF',
  accent: '#00FFA3',
  purple: '#7B61FF',
  orange: '#FF9F43',
  gradientStart: '#0E4A7A',
  gradientEnd: '#00D4FF',
  areaTop: 'rgba(0, 212, 255, 0.28)',
  areaBottom: 'rgba(0, 212, 255, 0.02)',
} as const

export const pieColors = [
  chartTheme.primary,
  chartTheme.accent,
  chartTheme.purple,
  chartTheme.orange,
  '#4DA3FF',
  '#5CE1E6',
]
