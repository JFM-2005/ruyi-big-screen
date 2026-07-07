<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { PieChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { CategoryItem } from '@/types/dashboard'

use([PieChart, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps<{
  data: CategoryItem[]
}>()

const colors = ['#00d4ff', '#00ffcc', '#6699ff', '#ffcc00', '#ff6b9d', '#aa88ff']

const option = computed(() => ({
  backgroundColor: 'transparent',
  color: colors,
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(0, 30, 60, 0.9)',
    borderColor: '#00d4ff',
    textStyle: { color: '#e0f7ff' },
    formatter: '{b}: {c}% ({d}%)',
  },
  legend: {
    orient: 'vertical',
    right: 10,
    top: 'center',
    textStyle: { color: 'rgba(160, 210, 240, 0.8)', fontSize: 11 },
    itemWidth: 10,
    itemHeight: 10,
  },
  series: [
    {
      type: 'pie',
      radius: ['42%', '68%'],
      center: ['38%', '50%'],
      avoidLabelOverlap: true,
      itemStyle: {
        borderRadius: 4,
        borderColor: 'rgba(0, 20, 40, 0.8)',
        borderWidth: 2,
      },
      label: { show: false },
      emphasis: {
        label: {
          show: true,
          fontSize: 13,
          fontWeight: 'bold',
          color: '#fff',
        },
      },
      data: props.data.map((d) => ({ name: d.name, value: d.value })),
    },
  ],
}))
</script>

<template>
  <VChart class="chart" :option="option" autoresize data-testid="pie-chart" />
</template>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
  min-height: 180px;
}
</style>
