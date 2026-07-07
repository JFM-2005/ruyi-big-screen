<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <section class="base-panel">
    <span class="base-panel__corner base-panel__corner--tl" />
    <span class="base-panel__corner base-panel__corner--tr" />
    <span class="base-panel__corner base-panel__corner--bl" />
    <span class="base-panel__corner base-panel__corner--br" />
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
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background:
    linear-gradient(135deg, rgb(8 30 58 / 88%) 0%, rgb(4 16 34 / 92%) 100%),
    repeating-linear-gradient(
      90deg,
      rgb(62 207 255 / 3%) 0,
      rgb(62 207 255 / 3%) 1px,
      transparent 1px,
      transparent 24px
    );
  border: 1px solid var(--screen-border);
  border-radius: 6px;
  box-shadow:
    inset 0 0 24px rgb(62 207 255 / 8%),
    0 0 18px rgb(62 207 255 / 6%),
    0 4px 24px rgb(0 0 0 / 40%);
  overflow: hidden;
}

.base-panel__corner {
  position: absolute;
  width: 14px;
  height: 14px;
  border-color: var(--screen-accent);
  border-style: solid;
  opacity: 0.75;
  pointer-events: none;
}

.base-panel__corner--tl {
  top: 0;
  left: 0;
  border-width: 2px 0 0 2px;
}

.base-panel__corner--tr {
  top: 0;
  right: 0;
  border-width: 2px 2px 0 0;
}

.base-panel__corner--bl {
  bottom: 0;
  left: 0;
  border-width: 0 0 2px 2px;
}

.base-panel__corner--br {
  right: 0;
  bottom: 0;
  border-width: 0 2px 2px 0;
}

.base-panel__header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 10px 16px;
  background: linear-gradient(90deg, transparent, rgb(62 207 255 / 10%), transparent);
  border-bottom: 1px solid rgb(62 207 255 / 14%);
}

.base-panel__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--screen-text);
  letter-spacing: 3px;
  white-space: nowrap;
  text-shadow: 0 0 12px rgb(62 207 255 / 25%);
}

.base-panel__decor {
  flex: 1;
  height: 1px;
  max-width: 80px;
  background: linear-gradient(90deg, transparent, var(--screen-primary));
}

.base-panel__decor--right {
  background: linear-gradient(90deg, var(--screen-primary), transparent);
}

.base-panel__body {
  flex: 1;
  padding: 12px;
  min-height: 0;
}
</style>
