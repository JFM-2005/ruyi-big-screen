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
    textStyle: { color: chartTheme.tooltipText, fontSize: 12 },
  },
  grid: {
    top: 28,
    right: 16,
    bottom: 28,
    left: 48,
  },
  xAxis: {
    type: 'category',
    data: props.data.map((d) => d.time),
    axisLine: { lineStyle: { color: chartTheme.axisLine } },
    axisLabel: { color: chartTheme.axisLabel, fontSize: 10 },
    axisTick: { show: false },
  },
  yAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: chartTheme.splitLine, type: 'dashed' } },
    axisLabel: { color: chartTheme.axisLabel, fontSize: 10 },
  },
  series: [
    {
      name: '访问量',
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 5,
      data: props.data.map((d) => d.value),
      lineStyle: { color: chartTheme.primary, width: 2 },
      itemStyle: { color: chartTheme.primary, borderColor: chartTheme.accent, borderWidth: 1 },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: chartTheme.areaTop },
            { offset: 1, color: chartTheme.areaBottom },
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
