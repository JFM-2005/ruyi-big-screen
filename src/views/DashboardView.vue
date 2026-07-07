<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import BigScreenLayout from '@/layouts/BigScreenLayout.vue'
import ScreenHeader from '@/components/ScreenHeader.vue'
import MetricCard from '@/components/MetricCard.vue'
import BasePanel from '@/components/BasePanel.vue'
import LineTrendChart from '@/charts/LineTrendChart.vue'
import PieStatusChart from '@/charts/PieStatusChart.vue'
import BarRankingChart from '@/charts/BarRankingChart.vue'
import RadarAbilityChart from '@/charts/RadarAbilityChart.vue'
import DataHubChart from '@/charts/DataHubChart.vue'
import { useDashboardStore } from '@/stores/dashboardStore'

const store = useDashboardStore()
const { data, loading, error } = storeToRefs(store)

const metrics = computed(() => data.value?.metrics ?? [])
const trend = computed(() => data.value?.trend ?? [])
const categories = computed(() => data.value?.categories ?? [])
const ranking = computed(() => data.value?.ranking ?? [])
const radar = computed(() => data.value?.radar ?? [])
const hubNodes = computed(() => data.value?.hubNodes ?? [])
const activities = computed(() => data.value?.activities ?? [])

const levelClass = (level: string) => `activity-list__item--${level}`

onMounted(() => {
  store.loadDashboard()
})
</script>

<template>
  <BigScreenLayout>
    <div class="dashboard">
      <ScreenHeader />

      <div v-if="loading" class="dashboard__status">数据加载中...</div>
      <div v-else-if="error" class="dashboard__status dashboard__status--error">
        {{ error }}
      </div>

      <template v-else-if="data">
        <section class="dashboard__metrics">
          <MetricCard v-for="metric in metrics" :key="metric.key" :metric="metric" />
        </section>

        <section class="dashboard__main">
          <aside class="dashboard__left">
            <BasePanel title="访问趋势" class="dashboard__panel dashboard__panel--trend">
              <LineTrendChart :data="trend" />
            </BasePanel>
            <BasePanel title="分类占比" class="dashboard__panel dashboard__panel--pie">
              <PieStatusChart :data="categories" />
            </BasePanel>
          </aside>

          <main class="dashboard__center">
            <BasePanel title="数据中枢" class="dashboard__panel dashboard__panel--hub">
              <DataHubChart :data="hubNodes" />
            </BasePanel>
          </main>

          <aside class="dashboard__right">
            <BasePanel title="业务模块排名" class="dashboard__panel dashboard__panel--bar">
              <BarRankingChart :data="ranking" />
            </BasePanel>
            <BasePanel title="能力雷达" class="dashboard__panel dashboard__panel--radar">
              <RadarAbilityChart :data="radar" />
            </BasePanel>
          </aside>
        </section>

        <section class="dashboard__bottom">
          <BasePanel title="实时动态" class="dashboard__panel dashboard__panel--activity">
            <ul class="activity-list">
              <li
                v-for="item in activities"
                :key="item.id"
                class="activity-list__item"
                :class="levelClass(item.level)"
              >
                <span class="activity-list__time">{{ item.time }}</span>
                <span class="activity-list__badge">{{ item.level }}</span>
                <span class="activity-list__message">{{ item.message }}</span>
              </li>
            </ul>
          </BasePanel>
        </section>
      </template>
    </div>
  </BigScreenLayout>
</template>

<style scoped>
.dashboard {
  width: 1920px;
  height: 1080px;
  padding: 0 16px 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(circle at 50% 0%, rgb(62 207 255 / 5%) 0%, transparent 42%),
    linear-gradient(rgb(62 207 255 / 3%) 1px, transparent 1px),
    linear-gradient(90deg, rgb(62 207 255 / 3%) 1px, transparent 1px);
  background-size:
    auto,
    40px 40px,
    40px 40px;
}

.dashboard__status {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: var(--screen-primary);
}

.dashboard__status--error {
  color: var(--screen-danger);
}

.dashboard__metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  padding: 12px 0;
}

.dashboard__main {
  flex: 1;
  display: grid;
  grid-template-columns: 420px 1fr 420px;
  gap: 16px;
  min-height: 0;
}

.dashboard__left,
.dashboard__right,
.dashboard__center {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
}

.dashboard__panel {
  flex: 1;
  min-height: 0;
}

.dashboard__panel--hub {
  flex: 1;
}

.dashboard__bottom {
  height: 180px;
  margin-top: 16px;
}

.dashboard__panel--activity {
  height: 100%;
}

.activity-list {
  list-style: none;
  margin: 0;
  padding: 0;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.activity-list__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 12px;
  font-size: 13px;
  background: rgb(8 36 68 / 28%);
  border-left: 3px solid var(--screen-primary);
  border-radius: 0 4px 4px 0;
}

.activity-list__item--success {
  border-left-color: var(--screen-success);
}

.activity-list__item--warning {
  border-left-color: var(--screen-warning);
}

.activity-list__item--error {
  border-left-color: var(--screen-danger);
}

.activity-list__item--info {
  border-left-color: #7eb8ff;
}

.activity-list__time {
  flex-shrink: 0;
  width: 70px;
  font-family: 'Courier New', Courier, monospace;
  color: rgb(160 210 240 / 60%);
  font-size: 12px;
}

.activity-list__badge {
  flex-shrink: 0;
  padding: 2px 8px;
  font-size: 10px;
  text-transform: uppercase;
  border-radius: 2px;
  background: rgb(0 80 120 / 40%);
  color: rgb(160 210 240 / 80%);
}

.activity-list__message {
  flex: 1;
  color: rgb(220 240 255 / 90%);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
