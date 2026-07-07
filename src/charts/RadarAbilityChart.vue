<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { RadarChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { RadarItem } from '@/types/dashboard'
import { chartTheme } from '@/utils/chartTheme'

use([RadarChart, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps<{
  data: RadarItem[]
}>()

const option = computed(() => ({
  backgroundColor: 'transparent',
  tooltip: {
    backgroundColor: chartTheme.tooltipBg,
    borderColor: chartTheme.tooltipBorder,
    textStyle: { color: chartTheme.tooltipText, fontSize: 12 },
  },
  radar: {
    indicator: props.data.map((d) => ({ name: d.name, max: 100 })),
    center: ['50%', '52%'],
    radius: '62%',
    axisName: { color: chartTheme.axisLabel, fontSize: 10 },
    splitLine: { lineStyle: { color: chartTheme.splitLine } },
    splitArea: {
      areaStyle: {
        color: ['rgba(0, 212, 255, 0.04)', 'rgba(123, 97, 255, 0.06)'],
      },
    },
    axisLine: { lineStyle: { color: chartTheme.axisLine } },
  },
  series: [
    {
      type: 'radar',
      data: [
        {
          value: props.data.map((d) => d.value),
          name: '系统能力',
          areaStyle: { color: 'rgba(0, 212, 255, 0.18)' },
          lineStyle: { color: chartTheme.primary, width: 2 },
          itemStyle: { color: chartTheme.accent },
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
