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
