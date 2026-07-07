<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { RankingItem } from '@/types/dashboard'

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
    backgroundColor: 'rgba(0, 30, 60, 0.9)',
    borderColor: '#00d4ff',
    textStyle: { color: '#e0f7ff' },
  },
  grid: {
    top: 10,
    right: 30,
    bottom: 10,
    left: 70,
  },
  xAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.1)' } },
    axisLabel: { color: 'rgba(160, 210, 240, 0.7)', fontSize: 11 },
  },
  yAxis: {
    type: 'category',
    data: sortedData.value.map((d) => d.city).reverse(),
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: 'rgba(160, 210, 240, 0.8)', fontSize: 12 },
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
            { offset: 0, color: '#0066cc' },
            { offset: 1, color: '#00ffcc' },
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
