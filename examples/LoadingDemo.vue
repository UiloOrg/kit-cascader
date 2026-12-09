<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [{ value: 'xihu', label: '西湖区' }],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const value = ref('');
const loading = ref(false);
</script>

<template>
  <div class="demo-row">
    <button type="button" class="demo-button" @click="loading = !loading">切换加载</button>
    <UCascader
      id="loading-cascader"
      v-model="value"
      :options="options"
      :loading="loading"
      placeholder="加载中"
      aria-label="加载态"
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
