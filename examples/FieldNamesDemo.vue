<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderFieldNames } from '@uilo/kit-cascader';

interface CustomOption extends Record<string, unknown> {
  id: string;
  name: string;
  items?: CustomOption[];
}

const options: CustomOption[] = [
  {
    id: 'zhejiang',
    name: '浙江',
    items: [
      { id: 'xihu', name: '西湖区' },
      { id: 'binjiang', name: '滨江区' },
    ],
  },
  {
    id: 'jiangsu',
    name: '江苏',
    items: [{ id: 'xuanwu', name: '玄武区' }],
  },
];

const fieldNames: CascaderFieldNames = {
  value: 'id',
  label: 'name',
  children: 'items',
};

const value = ref('xihu');
</script>

<template>
  <UCascader
    v-model="value"
    :options="options"
    :field-names="fieldNames"
    show-path
    placeholder="选择地区"
    aria-label="自定义字段"
  />
</template>
