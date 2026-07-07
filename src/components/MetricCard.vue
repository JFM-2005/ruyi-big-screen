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
  background:
    linear-gradient(135deg, rgb(8 36 68 / 42%) 0%, rgb(4 20 42 / 55%) 100%),
    radial-gradient(circle at top right, rgb(62 207 255 / 8%) 0%, transparent 55%);
  border: 1px solid rgb(62 207 255 / 18%);
  border-radius: 6px;
  box-shadow:
    inset 0 0 18px rgb(62 207 255 / 6%),
    0 0 12px rgb(62 207 255 / 4%);
}

.metric-card__icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--screen-primary), #1a6fb8);
  opacity: 0.95;
  flex-shrink: 0;
  box-shadow: 0 0 16px rgb(62 207 255 / 25%);
}

.metric-card__icon--visits {
  background: linear-gradient(135deg, var(--screen-primary), #1a6fb8);
}

.metric-card__icon--orders {
  background: linear-gradient(135deg, var(--screen-accent), #2aa893);
}

.metric-card__icon--users {
  background: linear-gradient(135deg, #7eb8ff, #4a66cc);
}

.metric-card__icon--health {
  background: linear-gradient(135deg, var(--screen-gold), #b8892f);
}

.metric-card__content {
  flex: 1;
  min-width: 0;
}

.metric-card__label {
  margin: 0 0 4px;
  font-size: 13px;
  color: var(--screen-text-muted);
}

.metric-card__value {
  margin: 0 0 4px;
  font-size: 30px;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
  text-shadow: 0 0 16px rgb(62 207 255 / 18%);
}

.metric-card__unit {
  margin-left: 4px;
  font-size: 14px;
  font-weight: 400;
  color: var(--screen-text-muted);
}

.metric-card__trend {
  margin: 0;
  font-size: 12px;
  color: var(--screen-text-muted);
}

.metric-card__trend--up {
  color: var(--screen-success);
}

.metric-card__trend--down {
  color: var(--screen-danger);
}

.metric-card__trend-label {
  margin-left: 4px;
  color: rgb(168 214 240 / 50%);
}
</style>
