<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption, type CascaderValue } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [{ value: 'xihu', label: 'Xihu' }],
      },
      {
        value: 'ningbo',
        label: 'Ningbo',
        children: [{ value: 'haishu', label: 'Haishu' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: 'Shanghai',
    children: [{ value: 'pudong', label: 'Pudong New Area' }],
  },
];

const value = ref<CascaderValue[]>(['xihu', 'pudong', 'haishu']);
</script>

<template>
  <UCascader
    id="collapse-tags-cascader"
    v-model="value"
    :options="options"
    multiple
    collapse-tags
    :max-collapse-tags="1"
    show-path
    clearable
    :sub-components="{ tag: { props: { variant: 'brand' } } }"
    placeholder="Select regions"
    aria-label="Collapsed tags"
  />
</template>
