<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      { value: 'xihu', label: 'Xihu' },
      { value: 'binjiang', label: 'Binjiang' },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [{ value: 'xuanwu', label: 'Xuanwu' }],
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
    placeholder="Select any level"
    aria-label="Select any level"
  />
</template>
