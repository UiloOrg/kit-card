<script lang="ts">
import { useComponentProps } from '@uilo/kit-config';
/** 卡片属性。 */
export interface Props {
  /** 标题。 */
  title?: string;
  /** 副标题。 */
  subtitle?: string;
  /**
   * 视觉变体。
   * @default 'outlined'
   */
  variant?: 'outlined' | 'plain' | 'raised';
  /**
   * 内边距。
   * @default 'md'
   */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /**
   * 悬停时是否抬升。
   * @default false
   * @en Whether the card lifts on hover.
   */
  hoverable?: boolean;
}

/** 卡片插槽。 */
export interface Slots {
  /** 顶部封面。 */
  cover: () => unknown;
  /** 头部自定义内容。 */
  header: () => unknown;
  /** 头部右侧操作。 */
  extra: () => unknown;
  /** 主体内容。 */
  default: () => unknown;
  /** 底部操作。 */
  footer: () => unknown;
}
</script>

<script setup lang="ts">
const rawProps = withDefaults(defineProps<Props>(), {
  title: '',
  subtitle: '',
  variant: 'outlined',
  padding: 'md',
  hoverable: false,
});
const props = useComponentProps('UCard', rawProps);
defineSlots<Slots>();
</script>

<template>
  <section
    class="u-card"
    :class="[
      `u-card--${props.variant}`,
      `u-card--padding-${props.padding}`,
      { 'is-hoverable': props.hoverable },
    ]"
  >
    <div v-if="$slots.cover" class="u-card__cover"><slot name="cover" /></div>
    <header
      v-if="props.title || props.subtitle || $slots.header || $slots.extra"
      class="u-card__header"
    >
      <div class="u-card__heading">
        <slot name="header">
          <h3 v-if="props.title" class="u-card__title">{{ props.title }}</h3>
          <p v-if="props.subtitle" class="u-card__subtitle">{{ props.subtitle }}</p>
        </slot>
      </div>
      <div v-if="$slots.extra" class="u-card__extra"><slot name="extra" /></div>
    </header>
    <div class="u-card__body"><slot /></div>
    <footer v-if="$slots.footer" class="u-card__footer"><slot name="footer" /></footer>
  </section>
</template>

<style scoped>
.u-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  container-type: inline-size;
  container-name: u-card;
  transition:
    transform var(--uilo-duration-fast) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-fast) var(--uilo-ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .u-card.is-hoverable:hover {
    box-shadow: var(--uilo-shadow-md);
    transform: translateY(calc(-1 * var(--uilo-size-2)));
  }
}

.u-card__cover {
  overflow: hidden;
  border-radius: var(--uilo-radius-lg) var(--uilo-radius-lg) 0 0;
}

.u-card__cover :slotted(img),
.u-card__cover :slotted(video) {
  display: block;
  width: 100%;
  height: auto;
}

.u-card--outlined {
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-card--plain {
  border: var(--uilo-border-width-hairline) solid transparent;
  background: var(--uilo-color-bg-subtle);
}

.u-card--raised {
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  box-shadow: var(--uilo-shadow-md);
}

.u-card--padding-none .u-card__header,
.u-card--padding-none .u-card__body,
.u-card--padding-none .u-card__footer {
  padding: 0;
}

.u-card--padding-sm {
  --u-card-padding: var(--uilo-space-3);
}

.u-card--padding-md {
  --u-card-padding: var(--uilo-space-4);
}

.u-card--padding-lg {
  --u-card-padding: var(--uilo-space-6);
}

.u-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--uilo-space-3);
  padding: var(--u-card-padding, var(--uilo-space-4));
  padding-bottom: 0;
}

.u-card__heading {
  min-width: 0;
}

.u-card__title {
  margin: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.u-card__subtitle {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-body);
}

.u-card__body {
  min-width: 0;
  padding: var(--u-card-padding, var(--uilo-space-4));
}

.u-card__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
  padding: var(--u-card-padding, var(--uilo-space-4));
  padding-top: 0;
}

@container u-card (width <= 480px) {
  .u-card__header {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-card {
    transition: none;
  }

  .u-card.is-hoverable:hover {
    transform: none;
  }
}
</style>
