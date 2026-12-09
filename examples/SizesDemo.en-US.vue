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

const smValue = ref('xihu');
const mdValue = ref('xihu');
const lgValue = ref('xihu');
</script>

<template>
  <div class="demo-row">
    <UCascader v-model="smValue" :options="options" size="sm" aria-label="Small" />
    <UCascader v-model="mdValue" :options="options" size="md" aria-label="Medium" />
    <UCascader v-model="lgValue" :options="options" size="lg" aria-label="Large" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > * {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}
</style>
