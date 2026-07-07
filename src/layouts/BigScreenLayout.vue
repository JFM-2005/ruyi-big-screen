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
    radial-gradient(ellipse at center top, rgb(26 78 120 / 28%) 0%, transparent 48%),
    radial-gradient(ellipse at center, #071a33 0%, var(--screen-bg-deep) 72%);
}

.big-screen-layout__scale {
  position: relative;
  overflow: hidden;
}
</style>
