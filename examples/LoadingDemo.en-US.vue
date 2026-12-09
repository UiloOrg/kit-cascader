<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [{ value: 'xihu', label: 'Xihu' }],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
  },
];

const value = ref('');
const loading = ref(false);
</script>

<template>
  <div class="demo-row">
    <button type="button" class="demo-button" @click="loading = !loading">Toggle loading</button>
    <UCascader
      id="loading-cascader"
      v-model="value"
      :options="options"
      :loading="loading"
      placeholder="Loading"
      aria-label="Loading"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > :deep(.u-cascader) {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}

.demo-button {
  min-height: var(--uilo-control-height-md);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}
</style>
