<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { RankingItem } from '@/types/dashboard'
import { chartTheme } from '@/utils/chartTheme'

use([BarChart, GridComponent, TooltipComponent, CanvasRenderer])

const props = defineProps<{
  data: RankingItem[]
}>()

const sortedData = computed(() => [...props.data].sort((a, b) => b.value - a.value))

const option = computed(() => ({
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    backgroundColor: chartTheme.tooltipBg,
    borderColor: chartTheme.tooltipBorder,
    textStyle: { color: chartTheme.tooltipText },
  },
  grid: {
    top: 10,
    right: 30,
    bottom: 10,
    left: 70,
  },
  xAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: chartTheme.splitLine } },
    axisLabel: { color: chartTheme.axisLabel, fontSize: 11 },
  },
  yAxis: {
    type: 'category',
    data: sortedData.value.map((d) => d.city).reverse(),
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: chartTheme.axisLabel, fontSize: 12 },
  },
  series: [
    {
      type: 'bar',
      data: sortedData.value.map((d) => d.value).reverse(),
      barWidth: 14,
      itemStyle: {
        borderRadius: [0, 4, 4, 0],
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 1,
          y2: 0,
          colorStops: [
            { offset: 0, color: chartTheme.gradientStart },
            { offset: 1, color: chartTheme.gradientEnd },
          ],
        },
      },
    },
  ],
}))
</script>

<template>
  <VChart class="chart" :option="option" autoresize data-testid="bar-chart" />
</template>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
  min-height: 180px;
}
</style>
