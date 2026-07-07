<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { ScatterChart, EffectScatterChart, LinesChart, LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { HubNode } from '@/types/dashboard'
import { chartTheme } from '@/utils/chartTheme'
import { observeResize } from '@/utils/resize'

use([
  ScatterChart,
  EffectScatterChart,
  LinesChart,
  LineChart,
  GridComponent,
  TooltipComponent,
  CanvasRenderer,
])

const CENTER: [number, number] = [50, 50]
const CENTER_NAME = '数据中枢'

const statusColor = {
  good: chartTheme.accent,
  warning: chartTheme.gold,
  danger: '#ff7a9a',
} as const

const props = defineProps<{
  data: HubNode[]
}>()

const chartRef = ref<InstanceType<typeof VChart> | null>(null)
let stopObserve: (() => void) | null = null

function buildRing(radius: number, points = 72): [number, number][] {
  return Array.from({ length: points + 1 }, (_, index) => {
    const angle = (index / points) * Math.PI * 2
    return [
      Number((CENTER[0] + radius * Math.cos(angle)).toFixed(2)),
      Number((CENTER[1] + radius * Math.sin(angle)).toFixed(2)),
    ]
  })
}

const mountainLine: [number, number][] = [
  [4, 14],
  [14, 24],
  [24, 18],
  [34, 28],
  [44, 20],
  [54, 30],
  [64, 22],
  [74, 28],
  [84, 18],
  [94, 24],
  [96, 14],
]

const option = computed(() => {
  const lineData = props.data.map((node) => ({
    coords: [node.coord, CENTER] as [[number, number], [number, number]],
  }))

  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: chartTheme.tooltipBg,
      borderColor: chartTheme.tooltipBorder,
      textStyle: { color: chartTheme.tooltipText, fontSize: 12 },
      formatter: (params: {
        name: string
        value?: number | number[]
        data?: HubNode & { value?: number[] }
      }) => {
        if (params.name === CENTER_NAME) {
          return `${CENTER_NAME}<br/>枢纽状态：运行正常<br/>驱动 ${props.data.length} 个业务节点`
        }
        const node = props.data.find((item) => item.name === params.name)
        if (!node) return params.name
        const statusLabel =
          node.status === 'good' ? '良好' : node.status === 'warning' ? '关注' : '告警'
        return `${node.name}<br/>活跃度：${node.value}<br/>状态：${statusLabel}<br/>${node.description}`
      },
    },
    grid: {
      top: 12,
      right: 12,
      bottom: 12,
      left: 12,
    },
    xAxis: {
      type: 'value',
      min: 0,
      max: 100,
      show: false,
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      show: false,
    },
    series: [
      {
        type: 'line',
        data: mountainLine,
        symbol: 'none',
        lineStyle: {
          color: 'rgba(62, 207, 255, 0.08)',
          width: 1.5,
        },
        z: 1,
      },
      {
        type: 'line',
        data: buildRing(36),
        symbol: 'none',
        lineStyle: {
          color: 'rgba(94, 240, 216, 0.12)',
          width: 1,
          type: 'dashed',
        },
        z: 2,
      },
      {
        type: 'line',
        data: buildRing(24),
        symbol: 'none',
        lineStyle: {
          color: 'rgba(62, 207, 255, 0.18)',
          width: 1,
        },
        z: 2,
      },
      {
        type: 'lines',
        coordinateSystem: 'cartesian2d',
        data: lineData,
        z: 3,
        effect: {
          show: true,
          period: 4,
          trailLength: 0.45,
          symbol: 'circle',
          symbolSize: 4,
          color: chartTheme.accent,
        },
        lineStyle: {
          color: 'rgba(94, 240, 216, 0.35)',
          width: 1.2,
          curveness: 0.08,
        },
      },
      {
        type: 'effectScatter',
        data: props.data.map((node) => ({
          name: node.name,
          value: [...node.coord, node.value],
          itemStyle: { color: statusColor[node.status] },
        })),
        symbolSize: (val: number[]) => Math.max(10, Math.min(val[2] / 4.5, 22)),
        showEffectOn: 'render',
        rippleEffect: {
          brushType: 'stroke',
          scale: 2.8,
          period: 5,
        },
        label: {
          show: true,
          formatter: '{b}',
          position: 'top',
          color: 'rgba(220, 245, 255, 0.92)',
          fontSize: 11,
        },
        itemStyle: {
          shadowBlur: 14,
          shadowColor: 'rgba(94, 240, 216, 0.35)',
        },
        z: 4,
      },
      {
        type: 'effectScatter',
        name: CENTER_NAME,
        data: [{ name: CENTER_NAME, value: [...CENTER, 100] }],
        symbolSize: 36,
        showEffectOn: 'render',
        rippleEffect: {
          brushType: 'stroke',
          scale: 4.5,
          period: 3,
        },
        label: {
          show: true,
          formatter: CENTER_NAME,
          position: 'inside',
          color: '#fff',
          fontSize: 12,
          fontWeight: 'bold',
        },
        itemStyle: {
          color: chartTheme.primary,
          shadowBlur: 24,
          shadowColor: 'rgba(62, 207, 255, 0.65)',
        },
        z: 5,
      },
      {
        type: 'scatter',
        data: [{ name: CENTER_NAME, value: [...CENTER, 100] }],
        symbolSize: 52,
        itemStyle: {
          color: 'rgba(62, 207, 255, 0.08)',
          borderColor: 'rgba(212, 184, 106, 0.35)',
          borderWidth: 1,
        },
        z: 2,
      },
    ],
  }
})

onMounted(() => {
  const root = chartRef.value?.$el as HTMLElement | undefined
  if (!root) return
  stopObserve = observeResize(root, () => {
    chartRef.value?.resize()
  })
})

onUnmounted(() => {
  stopObserve?.()
})
</script>

<template>
  <VChart ref="chartRef" class="chart" :option="option" autoresize data-testid="hub-chart" />
</template>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
  min-height: 300px;
}
</style>
