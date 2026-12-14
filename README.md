<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UCard Card

English | [简体中文](https://github.com/UiloOrg/kit-card/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Content container with header, actions, cover, body and footer slots.

- Category: Layout
- Since: 0.1.0
- Repository: [UiloOrg/kit-card](https://github.com/UiloOrg/kit-card)
- Documentation: [uiloorg.github.io/kit/components/card](https://uiloorg.github.io/kit/components/card)

## Install

```bash
pnpm add @uilo/kit-card
```

## Usage

```ts
import { UCard } from '@uilo/kit-card';
```

## Examples

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UImage } from '@uilo/kit-image';

import { UCard } from '@uilo/kit-card';

const cover = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 150"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#4f7cff"/><stop offset="1" stop-color="#22c55e"/></linearGradient></defs><rect width="320" height="150" fill="url(#g)"/></svg>',
)}`;
</script>

<template>
  <div class="example-grid">
    <UCard title="Demo app" subtitle="Installed 1.2.0" variant="raised">
      <template #extra><UButton size="sm" variant="ghost">More</UButton></template>
      Card body groups related information and actions.
      <template #footer>
        <UButton variant="primary" size="sm">Launch</UButton>
        <UButton size="sm">Uninstall</UButton>
      </template>
    </UCard>
    <UCard title="Plain card" variant="plain" padding="sm">
      Borderless container for secondary information.
    </UCard>
    <UCard title="No padding" padding="none">
      <div class="example-panel">Custom content area</div>
    </UCard>
    <UCard title="Cover card" subtitle="Lifts on hover" hoverable>
      <template #cover
        ><UImage class="card-cover" :src="cover" alt="Blue-green gradient cover" fit="cover"
      /></template>
      A card with a cover image for visual context.
    </UCard>
  </div>
</template>

<style scoped>
.example-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(var(--uilo-size-220), 1fr));
  gap: var(--uilo-space-4);
}

.card-cover {
  width: 100%;
  aspect-ratio: 32 / 15;
}

.example-panel {
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
}
</style>
```

## API

### Props

| Prop         | Type                                | Default      | Description                      |
| ------------ | ----------------------------------- | ------------ | -------------------------------- |
| `title?`     | `string`                            | `''`         | Title.                           |
| `subtitle?`  | `string`                            | `''`         | Subtitle.                        |
| `variant?`   | `'outlined' \| 'plain' \| 'raised'` | `'outlined'` | Visual variant.                  |
| `padding?`   | `'none' \| 'sm' \| 'md' \| 'lg'`    | `'md'`       | Inner padding.                   |
| `hoverable?` | `boolean`                           | `false`      | Whether the card lifts on hover. |

### Slots

| Slot      | Payload | Description     |
| --------- | ------- | --------------- |
| `cover`   | —       | Top cover.      |
| `header`  | —       | Custom header.  |
| `extra`   | —       | Header actions. |
| `default` | —       | Body content.   |
| `footer`  | —       | Footer actions. |
