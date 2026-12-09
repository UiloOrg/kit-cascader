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

const value = ref('xihu');

const filterMethod = (query: string, option: CascaderOption): boolean => {
  const keyword = query.trim().toLowerCase();
  return (
    (option.label?.toLowerCase().includes(keyword) ?? false) ||
    String(option.value).toLowerCase().includes(keyword)
  );
};
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    searchable
    :filter-method="filterMethod"
    show-path
    clearable
    placeholder="Search by name or value"
    aria-label="Search regions"
  />
</template>
