<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { calcScale, applyScale, DESIGN_WIDTH, DESIGN_HEIGHT } from '@/utils/resize'

const containerRef = ref<HTMLElement | null>(null)
const scaleWrapperRef = ref<HTMLElement | null>(null)

function updateScale(): void {
  if (!scaleWrapperRef.value || !containerRef.value) return

  const result = calcScale(window.innerWidth, window.innerHeight)
  applyScale(scaleWrapperRef.value, result)

  const offsetX = (window.innerWidth - DESIGN_WIDTH * result.scale) / 2
  const offsetY = (window.innerHeight - DESIGN_HEIGHT * result.scale) / 2
  scaleWrapperRef.value.style.marginLeft = `${Math.max(0, offsetX)}px`
  scaleWrapperRef.value.style.marginTop = `${Math.max(0, offsetY)}px`
}

onMounted(() => {
  updateScale()
  window.addEventListener('resize', updateScale)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateScale)
})
</script>

<template>
  <div ref="containerRef" class="big-screen-layout">
    <div class="big-screen-layout__vignette" aria-hidden="true" />
    <div ref="scaleWrapperRef" class="big-screen-layout__scale">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.big-screen-layout {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(ellipse 80% 50% at 50% -10%, rgb(0 212 255 / 8%) 0%, transparent 55%),
    radial-gradient(ellipse 60% 40% at 80% 100%, rgb(123 97 255 / 6%) 0%, transparent 50%),
    radial-gradient(ellipse at center, var(--screen-bg-mid) 0%, var(--screen-bg-deep) 72%);
  position: relative;
}

.big-screen-layout__vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, transparent 40%, rgb(0 0 0 / 45%) 100%);
  pointer-events: none;
  z-index: 0;
}

.big-screen-layout__scale {
  position: relative;
  overflow: hidden;
  z-index: 1;
}
</style>
