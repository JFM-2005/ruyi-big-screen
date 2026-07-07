<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { RadarChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { RadarItem } from '@/types/dashboard'

use([RadarChart, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps<{
  data: RadarItem[]
}>()

const option = computed(() => ({
  backgroundColor: 'transparent',
  tooltip: {
    backgroundColor: 'rgba(0, 30, 60, 0.9)',
    borderColor: '#00d4ff',
    textStyle: { color: '#e0f7ff' },
  },
  radar: {
    indicator: props.data.map((d) => ({ name: d.name, max: 100 })),
    center: ['50%', '52%'],
    radius: '65%',
    axisName: { color: 'rgba(160, 210, 240, 0.8)', fontSize: 11 },
    splitLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.15)' } },
    splitArea: {
      areaStyle: {
        color: ['rgba(0, 80, 120, 0.1)', 'rgba(0, 40, 80, 0.15)'],
      },
    },
    axisLine: { lineStyle: { color: 'rgba(0, 212, 255, 0.2)' } },
  },
  series: [
    {
      type: 'radar',
      data: [
        {
          value: props.data.map((d) => d.value),
          name: '系统能力',
          areaStyle: { color: 'rgba(0, 212, 255, 0.25)' },
          lineStyle: { color: '#00d4ff', width: 2 },
          itemStyle: { color: '#00ffcc' },
        },
      ],
    },
  ],
}))
</script>

<template>
  <VChart class="chart" :option="option" autoresize data-testid="radar-chart" />
</template>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
  min-height: 180px;
}
</style>
