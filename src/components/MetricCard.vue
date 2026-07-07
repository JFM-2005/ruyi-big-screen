<script setup lang="ts">
import { computed } from 'vue'
import { formatCompact, formatPercent } from '@/utils/format'
import type { MetricItem } from '@/types/dashboard'

const props = defineProps<{
  metric: MetricItem
}>()

const displayValue = computed(() => {
  if (props.metric.key === 'health') {
    return props.metric.value.toFixed(1)
  }
  return formatCompact(props.metric.value)
})

const trendClass = computed(() => ({
  'metric-card__trend--up': props.metric.trend > 0,
  'metric-card__trend--down': props.metric.trend < 0,
}))

const iconClass = computed(() => `metric-card__icon--${props.metric.icon}`)
</script>

<template>
  <article class="metric-card" data-testid="metric-card">
    <div class="metric-card__icon" :class="iconClass" />
    <div class="metric-card__content">
      <p class="metric-card__label">{{ metric.label }}</p>
      <p class="metric-card__value">
        {{ displayValue }}
        <span class="metric-card__unit">{{ metric.unit }}</span>
      </p>
      <p class="metric-card__trend" :class="trendClass">
        {{ formatPercent(metric.trend) }}
        <span class="metric-card__trend-label">较昨日</span>
      </p>
    </div>
  </article>
</template>

<style scoped>
.metric-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: linear-gradient(135deg, rgb(0 80 120 / 20%) 0%, rgb(0 40 80 / 30%) 100%);
  border: 1px solid rgb(0 212 255 / 20%);
  border-radius: 4px;
  box-shadow: inset 0 0 16px rgb(0 180 255 / 6%);
}

.metric-card__icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background: linear-gradient(135deg, #00d4ff, #0066cc);
  opacity: 0.9;
  flex-shrink: 0;
}

.metric-card__icon--visits {
  background: linear-gradient(135deg, #00d4ff, #0088cc);
}

.metric-card__icon--orders {
  background: linear-gradient(135deg, #00ffcc, #00aa88);
}

.metric-card__icon--users {
  background: linear-gradient(135deg, #6699ff, #4455cc);
}

.metric-card__icon--health {
  background: linear-gradient(135deg, #ffcc00, #ff8800);
}

.metric-card__content {
  flex: 1;
  min-width: 0;
}

.metric-card__label {
  margin: 0 0 4px;
  font-size: 13px;
  color: rgb(160 210 240 / 80%);
}

.metric-card__value {
  margin: 0 0 4px;
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
}

.metric-card__unit {
  margin-left: 4px;
  font-size: 14px;
  font-weight: 400;
  color: rgb(160 210 240 / 70%);
}

.metric-card__trend {
  margin: 0;
  font-size: 12px;
  color: rgb(160 210 240 / 60%);
}

.metric-card__trend--up {
  color: #00ff88;
}

.metric-card__trend--down {
  color: #ff6b6b;
}

.metric-card__trend-label {
  margin-left: 4px;
  color: rgb(160 210 240 / 50%);
}
</style>
