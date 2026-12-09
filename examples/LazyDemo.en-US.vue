<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  { value: 'zhejiang', label: 'Zhejiang' },
  { value: 'jiangsu', label: 'Jiangsu' },
];

const childrenMap: Record<string, CascaderOption[]> = {
  zhejiang: [
    { value: 'hangzhou', label: 'Hangzhou' },
    { value: 'ningbo', label: 'Ningbo' },
  ],
  jiangsu: [{ value: 'nanjing', label: 'Nanjing' }],
  hangzhou: [
    { value: 'xihu', label: 'Xihu', isLeaf: true },
    { value: 'binjiang', label: 'Binjiang', isLeaf: true },
  ],
  ningbo: [{ value: 'haishu', label: 'Haishu', isLeaf: true }],
  nanjing: [{ value: 'xuanwu', label: 'Xuanwu', isLeaf: true }],
};

const loadData = (option: CascaderOption): Promise<CascaderOption[]> =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(childrenMap[String(option.value)] ?? []), 400);
  });

const value = ref('');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    lazy
    :load-data="loadData"
    show-path
    clearable
    placeholder="Load regions level by level"
    aria-label="Lazy loaded regions"
  />
</template>
