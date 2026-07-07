<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { TrendPoint } from '@/types/dashboard'
import { chartTheme } from '@/utils/chartTheme'

use([LineChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps<{
  data: TrendPoint[]
}>()

const option = computed(() => ({
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'axis',
    backgroundColor: chartTheme.tooltipBg,
    borderColor: chartTheme.tooltipBorder,
    textStyle: { color: chartTheme.tooltipText },
  },
  grid: {
    top: 30,
    right: 20,
    bottom: 30,
    left: 50,
  },
  xAxis: {
    type: 'category',
    data: props.data.map((d) => d.time),
    axisLine: { lineStyle: { color: chartTheme.axisLine } },
    axisLabel: { color: chartTheme.axisLabel, fontSize: 11 },
    axisTick: { show: false },
  },
  yAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: chartTheme.splitLine } },
    axisLabel: { color: chartTheme.axisLabel, fontSize: 11 },
  },
  series: [
    {
      name: '访问量',
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      data: props.data.map((d) => d.value),
      lineStyle: { color: chartTheme.primary, width: 2 },
      itemStyle: { color: chartTheme.accent },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(62, 207, 255, 0.32)' },
            { offset: 1, color: 'rgba(62, 207, 255, 0.02)' },
          ],
        },
      },
    },
  ],
}))
</script>

<template>
  <VChart class="chart" :option="option" autoresize data-testid="line-chart" />
</template>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
  min-height: 180px;
}
</style>
