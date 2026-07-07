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

const accentClass = computed(() => `metric-card--${props.metric.icon}`)
</script>

<template>
  <article class="metric-card" :class="accentClass" data-testid="metric-card">
    <span class="metric-card__accent" />
    <div class="metric-card__content">
      <p class="metric-card__label">{{ metric.label }}</p>
      <p class="metric-card__value">
        {{ displayValue }}
        <span class="metric-card__unit">{{ metric.unit }}</span>
      </p>
      <p class="metric-card__trend" :class="trendClass">
        <span class="metric-card__trend-arrow">{{
          metric.trend > 0 ? '▲' : metric.trend < 0 ? '▼' : '—'
        }}</span>
        {{ formatPercent(metric.trend) }}
        <span class="metric-card__trend-label">较昨日</span>
      </p>
    </div>
  </article>
</template>

<style scoped>
.metric-card {
  position: relative;
  display: flex;
  align-items: stretch;
  padding: 14px 18px 14px 0;
  background: var(--screen-bg-panel);
  backdrop-filter: blur(var(--screen-glass-blur));
  border: 1px solid var(--screen-border);
  border-radius: var(--screen-radius);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 3%),
    0 2px 12px rgb(0 0 0 / 35%);
  overflow: hidden;
}

.metric-card__accent {
  flex-shrink: 0;
  width: 4px;
  margin-right: 16px;
  background: linear-gradient(180deg, var(--screen-primary), var(--screen-neon-purple));
  box-shadow: 0 0 10px var(--screen-glow);
}

.metric-card--orders .metric-card__accent {
  background: linear-gradient(180deg, var(--screen-accent), var(--screen-primary));
}

.metric-card--users .metric-card__accent {
  background: linear-gradient(180deg, var(--screen-neon-purple), #4da3ff);
}

.metric-card--health .metric-card__accent {
  background: linear-gradient(180deg, var(--screen-neon-orange), #ffb347);
}

.metric-card__content {
  flex: 1;
  min-width: 0;
}

.metric-card__label {
  margin: 0 0 6px;
  font-size: 12px;
  color: var(--screen-text-muted);
  letter-spacing: 1px;
}

.metric-card__value {
  margin: 0 0 4px;
  font-size: 32px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #fff;
  line-height: 1.1;
  text-shadow: 0 0 20px rgb(0 212 255 / 15%);
}

.metric-card__unit {
  margin-left: 4px;
  font-size: 13px;
  font-weight: 400;
  color: var(--screen-text-muted);
}

.metric-card__trend {
  margin: 0;
  font-size: 12px;
  font-family: var(--screen-font-mono);
  color: var(--screen-text-muted);
  display: flex;
  align-items: center;
  gap: 4px;
}

.metric-card__trend-arrow {
  font-size: 9px;
}

.metric-card__trend--up {
  color: var(--screen-success);
}

.metric-card__trend--down {
  color: var(--screen-danger);
}

.metric-card__trend-label {
  margin-left: 2px;
  color: rgb(168 196 224 / 50%);
  font-family: var(--screen-font-display);
}
</style>
