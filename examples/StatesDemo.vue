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
      aria-label="只读"
    />
    <UCascader
      id="states-disabled"
      v-model="disabledValue"
      :options="options"
      disabled
      placeholder="禁用"
      aria-label="禁用"
    />
    <UCascader
      id="states-invalid"
      v-model="invalidValue"
      :options="options"
      invalid
      placeholder="错误"
      aria-label="错误"
    />
    <UCascader
      id="states-required"
      v-model="requiredValue"
      :options="options"
      required
      placeholder="必填"
      aria-label="必填"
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
