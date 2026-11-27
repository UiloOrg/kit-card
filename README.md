# UCard Card

English | [简体中文](https://github.com/UiloOrg/kit-card/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Content container with header, actions, body and footer slots.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-card](https://github.com/UiloOrg/kit-card)
- Documentation：[uilo.dev/components/card](https://uilo.dev/components/card)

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

import { UCard } from '@uilo/kit-card';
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
  </div>
</template>

<style scoped>
.example-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--uilo-space-4);
}

.example-panel {
  padding: var(--uilo-space-4);
  background: var(--uilo-color-bg-subtle);
}
</style>
```

## API

### Props

| Prop        | Type                                | Default      | Description     |
| ----------- | ----------------------------------- | ------------ | --------------- |
| `title?`    | `string`                            | `—`          | Title.          |
| `subtitle?` | `string`                            | `—`          | Subtitle.       |
| `variant?`  | `'outlined' \| 'plain' \| 'raised'` | `'outlined'` | Visual variant. |
| `padding?`  | `'none' \| 'sm' \| 'md' \| 'lg'`    | `'md'`       | Inner padding.  |

### Slots

| Slot      | Payload | Description     |
| --------- | ------- | --------------- |
| `header`  | —       | Custom header.  |
| `extra`   | —       | Header actions. |
| `default` | —       | Body content.   |
| `footer`  | —       | Footer actions. |
