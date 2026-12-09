<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  { value: 'zhejiang', label: '浙江' },
  { value: 'jiangsu', label: '江苏' },
];

const childrenMap: Record<string, CascaderOption[]> = {
  zhejiang: [
    { value: 'hangzhou', label: '杭州' },
    { value: 'ningbo', label: '宁波' },
  ],
  jiangsu: [{ value: 'nanjing', label: '南京' }],
  hangzhou: [
    { value: 'xihu', label: '西湖区', isLeaf: true },
    { value: 'binjiang', label: '滨江区', isLeaf: true },
  ],
  ningbo: [{ value: 'haishu', label: '海曙区', isLeaf: true }],
  nanjing: [{ value: 'xuanwu', label: '玄武区', isLeaf: true }],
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
    placeholder="逐级加载地区"
    aria-label="懒加载地区"
  />
</template>
