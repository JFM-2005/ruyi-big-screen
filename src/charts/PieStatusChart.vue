<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { PieChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { CategoryItem } from '@/types/dashboard'
import { chartTheme, pieColors } from '@/utils/chartTheme'

use([PieChart, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps<{
  data: CategoryItem[]
}>()

const option = computed(() => ({
  backgroundColor: 'transparent',
  color: pieColors,
  tooltip: {
    trigger: 'item',
    backgroundColor: chartTheme.tooltipBg,
    borderColor: chartTheme.tooltipBorder,
    textStyle: { color: chartTheme.tooltipText, fontSize: 12 },
    formatter: '{b}: {c}% ({d}%)',
  },
  legend: {
    orient: 'vertical',
    right: 8,
    top: 'center',
    textStyle: { color: chartTheme.axisLabel, fontSize: 10 },
    itemWidth: 8,
    itemHeight: 8,
  },
  series: [
    {
      type: 'pie',
      radius: ['44%', '66%'],
      center: ['36%', '50%'],
      avoidLabelOverlap: true,
      itemStyle: {
        borderRadius: 2,
        borderColor: 'rgba(5, 10, 20, 0.9)',
        borderWidth: 2,
      },
      label: { show: false },
      emphasis: {
        label: {
          show: true,
          fontSize: 12,
          fontWeight: 'bold',
          color: '#fff',
        },
        itemStyle: {
          shadowBlur: 12,
          shadowColor: 'rgba(0, 212, 255, 0.4)',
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
