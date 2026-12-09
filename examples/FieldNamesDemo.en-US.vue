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
    name: 'Zhejiang',
    items: [
      { id: 'xihu', name: 'Xihu' },
      { id: 'binjiang', name: 'Binjiang' },
    ],
  },
  {
    id: 'jiangsu',
    name: 'Jiangsu',
    items: [{ id: 'xuanwu', name: 'Xuanwu' }],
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
    placeholder="Select regions"
    aria-label="Custom fields"
  />
</template>
