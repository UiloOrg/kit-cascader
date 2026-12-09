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

const smValue = ref('xihu');
const mdValue = ref('xihu');
const lgValue = ref('xihu');
</script>

<template>
  <div class="demo-row">
    <UCascader v-model="smValue" :options="options" size="sm" aria-label="小尺寸" />
    <UCascader v-model="mdValue" :options="options" size="md" aria-label="中尺寸" />
    <UCascader v-model="lgValue" :options="options" size="lg" aria-label="大尺寸" />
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
