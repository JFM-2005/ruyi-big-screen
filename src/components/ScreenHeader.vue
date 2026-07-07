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
    <div class="screen-header__scan" aria-hidden="true" />
    <div class="screen-header__side screen-header__side--left">
      <span class="screen-header__badge">DataBigScreen v1.0</span>
      <span class="screen-header__status">
        <span class="screen-header__status-dot" />
        中枢运行中
      </span>
    </div>
    <div class="screen-header__center">
      <div class="screen-header__glow" />
      <div class="screen-header__bracket screen-header__bracket--left" />
      <div class="screen-header__bracket screen-header__bracket--right" />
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
  height: 76px;
  padding: 0 24px;
  background: var(--screen-bg-header);
  border-bottom: 1px solid var(--screen-border-strong);
  box-shadow: 0 4px 24px rgb(0 0 0 / 35%);
  position: relative;
  overflow: hidden;
}

.screen-header::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 5%,
    var(--screen-primary) 30%,
    var(--screen-accent) 50%,
    var(--screen-neon-purple) 70%,
    transparent 95%
  );
  opacity: 0.7;
}

.screen-header__scan {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgb(0 212 255 / 2%) 2px,
    rgb(0 212 255 / 2%) 3px
  );
  pointer-events: none;
  opacity: 0.5;
}

.screen-header__side {
  display: flex;
  align-items: center;
  gap: 14px;
  z-index: 1;
}

.screen-header__side--right {
  justify-content: flex-end;
}

.screen-header__badge {
  padding: 4px 10px;
  font-size: 11px;
  font-family: var(--screen-font-mono);
  color: var(--screen-primary);
  border: 1px solid var(--screen-border-strong);
  border-radius: 2px;
  background: rgb(0 212 255 / 6%);
  letter-spacing: 1px;
}

.screen-header__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--screen-text-muted);
}

.screen-header__status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--screen-accent);
  box-shadow: 0 0 8px var(--screen-accent);
  animation: pulse 2s ease-in-out infinite;
}

.screen-header__center {
  text-align: center;
  position: relative;
  z-index: 1;
}

.screen-header__glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 480px;
  height: 70px;
  background: radial-gradient(
    ellipse,
    rgb(0 212 255 / 18%) 0%,
    rgb(123 97 255 / 8%) 45%,
    transparent 70%
  );
  pointer-events: none;
}

.screen-header__bracket {
  position: absolute;
  top: 50%;
  width: 16px;
  height: 36px;
  border: 2px solid var(--screen-primary);
  opacity: 0.55;
  transform: translateY(-50%);
}

.screen-header__bracket--left {
  right: calc(100% + 20px);
  border-right: none;
}

.screen-header__bracket--right {
  left: calc(100% + 20px);
  border-left: none;
}

.screen-header__title {
  margin: 0;
  font-size: 34px;
  font-weight: 700;
  letter-spacing: 10px;
  background: linear-gradient(
    180deg,
    #fff 0%,
    var(--screen-primary) 50%,
    var(--screen-accent) 100%
  );
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 20px rgb(0 212 255 / 35%));
}

.screen-header__subtitle {
  margin: 2px 0 0;
  font-size: 11px;
  color: var(--screen-text-muted);
  letter-spacing: 3px;
  text-transform: uppercase;
}

.screen-header__time {
  font-size: 15px;
  font-family: var(--screen-font-mono);
  color: var(--screen-primary);
  letter-spacing: 1px;
  padding: 4px 10px;
  border: 1px solid var(--screen-border);
  background: rgb(0 212 255 / 5%);
  border-radius: 2px;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
    box-shadow: 0 0 8px var(--screen-accent);
  }

  50% {
    opacity: 0.5;
    box-shadow: 0 0 4px var(--screen-accent);
  }
}
</style>
