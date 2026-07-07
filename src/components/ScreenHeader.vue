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
      <span class="screen-header__badge">DataBigScreen v1.0</span>
      <span class="screen-header__status">
        <span class="screen-header__status-dot" />
        中枢运行中
      </span>
    </div>
    <div class="screen-header__center">
      <div class="screen-header__glow" />
      <div class="screen-header__line screen-header__line--left" />
      <div class="screen-header__line screen-header__line--right" />
      <h1 class="screen-header__title" data-testid="page-title">数据大屏</h1>
      <p class="screen-header__subtitle">智能教学数据中心 · DataBigScreen</p>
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
  background:
    linear-gradient(180deg, rgb(8 36 68 / 72%) 0%, transparent 100%),
    radial-gradient(circle at 50% 0%, rgb(62 207 255 / 10%) 0%, transparent 55%);
  border-bottom: 1px solid rgb(62 207 255 / 18%);
  position: relative;
}

.screen-header::before {
  content: '';
  position: absolute;
  inset: auto 10% 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgb(94 240 216 / 45%), transparent);
}

.screen-header__side {
  display: flex;
  align-items: center;
  gap: 12px;
}

.screen-header__side--right {
  justify-content: flex-end;
}

.screen-header__badge {
  padding: 4px 12px;
  font-size: 12px;
  color: var(--screen-primary);
  border: 1px solid rgb(62 207 255 / 28%);
  border-radius: 2px;
  background: rgb(8 40 72 / 35%);
}

.screen-header__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--screen-text-muted);
}

.screen-header__status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--screen-accent);
  box-shadow: 0 0 10px rgb(94 240 216 / 70%);
  animation: pulse 2s ease-in-out infinite;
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
  width: 420px;
  height: 64px;
  background: radial-gradient(ellipse, rgb(62 207 255 / 22%) 0%, transparent 70%);
  pointer-events: none;
}

.screen-header__line {
  position: absolute;
  top: 50%;
  width: 120px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgb(212 184 106 / 55%), transparent);
}

.screen-header__line--left {
  right: calc(100% + 18px);
}

.screen-header__line--right {
  left: calc(100% + 18px);
}

.screen-header__title {
  margin: 0;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: 8px;
  background: linear-gradient(
    180deg,
    #fff 0%,
    var(--screen-primary) 55%,
    var(--screen-accent) 100%
  );
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgb(62 207 255 / 35%);
}

.screen-header__subtitle {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--screen-text-muted);
  letter-spacing: 2px;
}

.screen-header__time {
  font-size: 16px;
  font-family: 'Courier New', Courier, monospace;
  color: var(--screen-primary);
  letter-spacing: 1px;
  text-shadow: 0 0 12px rgb(62 207 255 / 25%);
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.45;
  }
}
</style>
