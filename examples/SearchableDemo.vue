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
    placeholder="搜索名称或值"
    aria-label="搜索地区"
  />
</template>
