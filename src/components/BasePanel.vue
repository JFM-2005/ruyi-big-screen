<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <section class="base-panel">
    <header class="base-panel__header">
      <span class="base-panel__decor base-panel__decor--left" />
      <h3 class="base-panel__title">{{ title }}</h3>
      <span class="base-panel__decor base-panel__decor--right" />
    </header>
    <div class="base-panel__body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.base-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(135deg, rgb(8 28 56 / 85%) 0%, rgb(4 18 38 / 90%) 100%);
  border: 1px solid rgb(0 212 255 / 25%);
  border-radius: 4px;
  box-shadow:
    inset 0 0 20px rgb(0 180 255 / 8%),
    0 4px 24px rgb(0 0 0 / 40%);
  overflow: hidden;
}

.base-panel__header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 10px 16px;
  background: linear-gradient(90deg, transparent, rgb(0 180 255 / 12%), transparent);
  border-bottom: 1px solid rgb(0 212 255 / 15%);
}

.base-panel__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #e0f7ff;
  letter-spacing: 2px;
  white-space: nowrap;
}

.base-panel__decor {
  flex: 1;
  height: 1px;
  max-width: 80px;
  background: linear-gradient(90deg, transparent, #00d4ff);
}

.base-panel__decor--right {
  background: linear-gradient(90deg, #00d4ff, transparent);
}

.base-panel__body {
  flex: 1;
  padding: 12px;
  min-height: 0;
}
</style>
