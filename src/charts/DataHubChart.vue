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
  warning: chartTheme.orange,
  danger: chartTheme.primary,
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

const hudCrossH: [number, number][] = [
  [8, 50],
  [92, 50],
]
const hudCrossV: [number, number][] = [
  [50, 8],
  [50, 92],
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
      top: 8,
      right: 8,
      bottom: 8,
      left: 8,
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
        data: hudCrossH,
        symbol: 'none',
        lineStyle: { color: 'rgba(0, 212, 255, 0.06)', width: 1, type: 'dashed' },
        z: 1,
      },
      {
        type: 'line',
        data: hudCrossV,
        symbol: 'none',
        lineStyle: { color: 'rgba(0, 212, 255, 0.06)', width: 1, type: 'dashed' },
        z: 1,
      },
      {
        type: 'line',
        data: buildRing(38),
        symbol: 'none',
        lineStyle: { color: 'rgba(123, 97, 255, 0.18)', width: 1, type: 'dotted' },
        z: 2,
      },
      {
        type: 'line',
        data: buildRing(28),
        symbol: 'none',
        lineStyle: { color: 'rgba(0, 212, 255, 0.22)', width: 1 },
        z: 2,
      },
      {
        type: 'line',
        data: buildRing(18),
        symbol: 'none',
        lineStyle: { color: 'rgba(0, 255, 163, 0.12)', width: 1, type: 'dashed' },
        z: 2,
      },
      {
        type: 'lines',
        coordinateSystem: 'cartesian2d',
        data: lineData,
        z: 3,
        effect: {
          show: true,
          period: 3.5,
          trailLength: 0.5,
          symbol: 'circle',
          symbolSize: 5,
          color: chartTheme.accent,
        },
        lineStyle: {
          color: 'rgba(0, 212, 255, 0.28)',
          width: 1,
          curveness: 0.06,
        },
      },
      {
        type: 'effectScatter',
        data: props.data.map((node) => ({
          name: node.name,
          value: [...node.coord, node.value],
          itemStyle: { color: statusColor[node.status] },
        })),
        symbolSize: (val: number[]) => Math.max(10, Math.min(val[2] / 4.5, 20)),
        showEffectOn: 'render',
        rippleEffect: {
          brushType: 'stroke',
          scale: 2.5,
          period: 4,
        },
        label: {
          show: true,
          formatter: '{b}',
          position: 'top',
          color: 'rgba(232, 244, 255, 0.9)',
          fontSize: 10,
        },
        itemStyle: {
          shadowBlur: 16,
          shadowColor: 'rgba(0, 255, 163, 0.35)',
        },
        z: 4,
      },
      {
        type: 'scatter',
        data: [{ name: CENTER_NAME, value: [...CENTER, 100] }],
        symbolSize: 58,
        itemStyle: {
          color: 'rgba(0, 212, 255, 0.06)',
          borderColor: 'rgba(123, 97, 255, 0.45)',
          borderWidth: 1.5,
          shadowBlur: 20,
          shadowColor: 'rgba(0, 212, 255, 0.35)',
        },
        z: 3,
      },
      {
        type: 'effectScatter',
        name: CENTER_NAME,
        data: [{ name: CENTER_NAME, value: [...CENTER, 100] }],
        symbolSize: 34,
        showEffectOn: 'render',
        rippleEffect: {
          brushType: 'stroke',
          scale: 5,
          period: 2.8,
        },
        label: {
          show: true,
          formatter: CENTER_NAME,
          position: 'inside',
          color: '#fff',
          fontSize: 11,
          fontWeight: 'bold',
        },
        itemStyle: {
          color: chartTheme.primary,
          shadowBlur: 28,
          shadowColor: 'rgba(0, 212, 255, 0.75)',
        },
        z: 5,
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
