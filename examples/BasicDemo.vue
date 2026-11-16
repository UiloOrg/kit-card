<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UCard } from '@uilo/kit-card';
</script>

<template>
  <div class="example-grid">
    <UCard title="演示应用" subtitle="已安装 1.2.0" variant="raised">
      <template #extra><UButton size="sm" variant="ghost">更多</UButton></template>
      卡片主体内容，用于分组相关信息和操作。
      <template #footer>
        <UButton variant="primary" size="sm">启动</UButton>
        <UButton size="sm">卸载</UButton>
      </template>
    </UCard>
    <UCard title="纯色卡片" variant="plain" padding="sm"> 无边框的次要信息容器。 </UCard>
    <UCard title="无内边距" padding="none">
      <div class="example-panel">自定义内容区域</div>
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
