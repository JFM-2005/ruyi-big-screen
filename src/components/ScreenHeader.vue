<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { formatTime } from '@/utils/format'

const currentTime = ref(formatTime(new Date()))
let timer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  timer = setInterval(() => {
    currentTime.value = formatTime(new Date())
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <header class="screen-header" data-testid="screen-header">
    <div class="screen-header__side screen-header__side--left">
      <span class="screen-header__badge">RuyiBigScreen v1.0</span>
    </div>
    <div class="screen-header__center">
      <div class="screen-header__glow" />
      <h1 class="screen-header__title" data-testid="page-title">如意数据大屏</h1>
      <p class="screen-header__subtitle">RuyiBigScreen · 数据可视化教学演示平台</p>
    </div>
    <div class="screen-header__side screen-header__side--right">
      <time class="screen-header__time" data-testid="current-time">{{ currentTime }}</time>
    </div>
  </header>
</template>

<style scoped>
.screen-header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: 80px;
  padding: 0 24px;
  background: linear-gradient(180deg, rgb(0 40 80 / 60%) 0%, transparent 100%);
  border-bottom: 1px solid rgb(0 212 255 / 20%);
  position: relative;
}

.screen-header__side {
  display: flex;
  align-items: center;
}

.screen-header__side--right {
  justify-content: flex-end;
}

.screen-header__badge {
  padding: 4px 12px;
  font-size: 12px;
  color: #00d4ff;
  border: 1px solid rgb(0 212 255 / 30%);
  border-radius: 2px;
  background: rgb(0 80 120 / 20%);
}

.screen-header__center {
  text-align: center;
  position: relative;
}

.screen-header__glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  height: 60px;
  background: radial-gradient(ellipse, rgb(0 180 255 / 25%) 0%, transparent 70%);
  pointer-events: none;
}

.screen-header__title {
  margin: 0;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: 8px;
  background: linear-gradient(180deg, #fff 0%, #00d4ff 100%);
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgb(0 212 255 / 50%);
}

.screen-header__subtitle {
  margin: 4px 0 0;
  font-size: 12px;
  color: rgb(160 210 240 / 60%);
  letter-spacing: 2px;
}

.screen-header__time {
  font-size: 16px;
  font-family: 'Courier New', Courier, monospace;
  color: #00d4ff;
  letter-spacing: 1px;
}
</style>
