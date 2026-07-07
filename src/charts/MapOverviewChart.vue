<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { ScatterChart, EffectScatterChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, VisualMapComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { MapPoint } from '@/types/dashboard'

use([
  ScatterChart,
  EffectScatterChart,
  GridComponent,
  TooltipComponent,
  VisualMapComponent,
  CanvasRenderer,
])

const props = defineProps<{
  data: MapPoint[]
}>()

const option = computed(() => ({
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(0, 30, 60, 0.9)',
    borderColor: '#00d4ff',
    textStyle: { color: '#e0f7ff' },
    formatter: (params: { name: string; value: number[] }) => {
      return `${params.name}<br/>活跃指数: ${params.value[2]}`
    },
  },
  grid: {
    top: 20,
    right: 20,
    bottom: 30,
    left: 50,
  },
  xAxis: {
    type: 'value',
    min: 100,
    max: 125,
    splitLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.08)' } },
    axisLabel: {
      color: 'rgba(160, 210, 240, 0.5)',
      fontSize: 10,
      formatter: (v: number) => `${v}°E`,
    },
  },
  yAxis: {
    type: 'value',
    min: 20,
    max: 42,
    splitLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.08)' } },
    axisLabel: {
      color: 'rgba(160, 210, 240, 0.5)',
      fontSize: 10,
      formatter: (v: number) => `${v}°N`,
    },
  },
  visualMap: {
    min: 4000,
    max: 10000,
    calculable: false,
    orient: 'horizontal',
    left: 'center',
    bottom: 0,
    textStyle: { color: 'rgba(160, 210, 240, 0.7)', fontSize: 10 },
    inRange: {
      color: ['#0066cc', '#00d4ff', '#00ffcc'],
    },
  },
  series: [
    {
      type: 'effectScatter',
      data: props.data.map((p) => ({
        name: p.name,
        value: [p.lng, p.lat, p.value],
      })),
      symbolSize: (val: number[]) => Math.max(12, Math.min(val[2] / 400, 36)),
      showEffectOn: 'render',
      rippleEffect: {
        brushType: 'stroke',
        scale: 2.5,
        period: 4,
      },
      itemStyle: {
        shadowBlur: 12,
        shadowColor: 'rgba(0, 255, 204, 0.4)',
      },
    },
    {
      type: 'scatter',
      data: props.data.map((p) => ({
        name: p.name,
        value: [p.lng, p.lat, p.value],
      })),
      symbolSize: 6,
      itemStyle: { color: '#00d4ff' },
      label: {
        show: true,
        formatter: '{b}',
        position: 'top',
        color: 'rgba(200, 230, 255, 0.9)',
        fontSize: 11,
      },
    },
  ],
}))
</script>

<template>
  <VChart class="chart" :option="option" autoresize data-testid="map-chart" />
</template>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
  min-height: 300px;
}
</style>
