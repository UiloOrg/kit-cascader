<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      { value: 'xihu', label: '西湖区' },
      { value: 'binjiang', label: '滨江区' },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'xuanwu', label: '玄武区' }],
  },
];

const value = ref('zhejiang');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    change-on-select
    show-path
    placeholder="任意层级可选"
    aria-label="任意层级可选"
  />
</template>
