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

const readOnlyValue = ref('xihu');
const disabledValue = ref('');
const invalidValue = ref('');
const requiredValue = ref('');
</script>

<template>
  <div class="demo-row">
    <UCascader
      id="states-readonly"
      v-model="readOnlyValue"
      :options="options"
      read-only
      aria-label="Read-only"
    />
    <UCascader
      id="states-disabled"
      v-model="disabledValue"
      :options="options"
      disabled
      placeholder="Disabled"
      aria-label="Disabled"
    />
    <UCascader
      id="states-invalid"
      v-model="invalidValue"
      :options="options"
      invalid
      placeholder="Invalid"
      aria-label="Invalid"
    />
    <UCascader
      id="states-required"
      v-model="requiredValue"
      :options="options"
      required
      placeholder="Required"
      aria-label="Required"
    />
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
