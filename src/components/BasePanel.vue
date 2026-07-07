<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    variant?: 'default' | 'hero'
  }>(),
  { variant: 'default' },
)
</script>

<template>
  <section class="base-panel" :class="{ 'base-panel--hero': variant === 'hero' }">
    <span class="base-panel__corner base-panel__corner--tl" />
    <span class="base-panel__corner base-panel__corner--tr" />
    <span class="base-panel__corner base-panel__corner--bl" />
    <span class="base-panel__corner base-panel__corner--br" />
    <header class="base-panel__header">
      <span class="base-panel__bar" />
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
  background: var(--screen-bg-panel);
  backdrop-filter: blur(var(--screen-glass-blur));
  border: 1px solid var(--screen-border);
  border-radius: var(--screen-radius);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 4%),
    inset 0 0 20px rgb(0 212 255 / 4%),
    0 4px 24px rgb(0 0 0 / 45%);
  overflow: hidden;
}

.base-panel--hero {
  border-color: var(--screen-border-strong);
  box-shadow:
    inset 0 0 32px rgb(0 212 255 / 6%),
    0 0 28px var(--screen-glow),
    0 0 48px var(--screen-glow-purple),
    0 4px 32px rgb(0 0 0 / 50%);
}

.base-panel__corner {
  position: absolute;
  width: 10px;
  height: 10px;
  border-color: var(--screen-primary);
  border-style: solid;
  opacity: 0.9;
  pointer-events: none;
  z-index: 2;
}

.base-panel--hero .base-panel__corner {
  border-color: var(--screen-accent);
  box-shadow: 0 0 6px var(--screen-glow);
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
  padding: 0 16px;
  height: 38px;
  background: var(--screen-bg-header);
  border-bottom: 1px solid var(--screen-border);
  position: relative;
}

.base-panel__bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, var(--screen-primary), var(--screen-neon-purple));
  box-shadow: 0 0 8px var(--screen-glow);
}

.base-panel--hero .base-panel__bar {
  width: 4px;
  background: linear-gradient(
    180deg,
    var(--screen-accent),
    var(--screen-primary),
    var(--screen-neon-purple)
  );
}

.base-panel__title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--screen-text);
  letter-spacing: 4px;
  white-space: nowrap;
}

.base-panel--hero .base-panel__title {
  font-size: 16px;
  letter-spacing: 6px;
  text-shadow: 0 0 16px var(--screen-glow);
}

.base-panel__decor {
  flex: 1;
  height: 1px;
  max-width: 72px;
  background: linear-gradient(90deg, transparent, var(--screen-primary));
  opacity: 0.6;
}

.base-panel__decor--right {
  background: linear-gradient(90deg, var(--screen-primary), transparent);
}

.base-panel__body {
  flex: 1;
  padding: 10px 12px 12px;
  min-height: 0;
  background: linear-gradient(180deg, rgb(8 18 32 / 20%) 0%, transparent 100%);
}
</style>
