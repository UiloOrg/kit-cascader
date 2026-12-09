<script setup lang="ts">
import { ref } from 'vue';

import { UCascader, type CascaderOption, type CascaderValue } from '@uilo/kit-cascader';

const options: CascaderOption[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [{ value: 'xihu', label: '西湖区' }],
      },
      {
        value: 'ningbo',
        label: '宁波',
        children: [{ value: 'haishu', label: '海曙区' }],
      },
    ],
  },
  {
    value: 'shanghai',
    label: '上海',
    children: [{ value: 'pudong', label: '浦东新区' }],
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
    placeholder="选择地区"
    aria-label="折叠标签"
  />
</template>
